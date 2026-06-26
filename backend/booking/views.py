import uuid

from django.contrib.auth import get_user_model
from django.db.models import Avg, Count, Min, Q, Sum
from django.shortcuts import get_object_or_404
from rest_framework import permissions, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import AuditLog, Booking, City, Favorite, Hotel, Notification, Offer, Payment, Review
from .permissions import IsAdminRole, IsManagerOrAdmin
from .serializers import (
    BookingCreateSerializer,
    BookingSerializer,
    DestinationSerializer,
    HotelSerializer,
    LoginSerializer,
    NotificationSerializer,
    PaymentSerializer,
    RegisterSerializer,
    ReviewSerializer,
    token_for,
    user_payload,
)

User = get_user_model()


@api_view(["GET"])
def health(request):
    return Response({"status": "ok", "service": "hotel-booker-django-api"})


class RegisterView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response({"user": user_payload(user), "token": token_for(user)}, status=status.HTTP_201_CREATED)


class LoginView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data["user"]
        return Response({"user": user_payload(user), "token": token_for(user)})


@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def me(request):
    return Response({"user": user_payload(request.user)})


class HotelListView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        hotels = Hotel.objects.select_related("city", "city__country").prefetch_related("rooms").filter(status="active")
        destination = request.query_params.get("destination")
        min_price = request.query_params.get("minPrice")
        max_price = request.query_params.get("maxPrice")
        rating = request.query_params.get("rating")
        amenities = request.query_params.get("amenities")
        sort = request.query_params.get("sort", "rating")

        if destination:
            hotels = hotels.filter(Q(name__icontains=destination) | Q(address__icontains=destination) | Q(city__name__icontains=destination))
        if min_price:
            hotels = hotels.filter(base_price__gte=min_price)
        if max_price:
            hotels = hotels.filter(base_price__lte=max_price)
        if rating:
            hotels = hotels.filter(review_score__gte=rating)
        if amenities:
            for amenity in [item.strip() for item in amenities.split(",") if item.strip()]:
                hotels = hotels.filter(amenities__icontains=amenity)

        ordering = {
            "price": "base_price",
            "popularity": "-review_count",
            "rating": "-review_score",
            "newest": "-created_at",
            "distance": "-review_score",
        }.get(sort, "-review_score")
        return Response({"hotels": HotelSerializer(hotels.order_by(ordering)[:40], many=True).data})

    def post(self, request):
        self.check_permissions(request)
        return Response({"message": "Hotel creation is available through Django admin or manager forms."}, status=status.HTTP_202_ACCEPTED)

    def get_permissions(self):
        if self.request.method == "POST":
            return [IsManagerOrAdmin()]
        return [permissions.AllowAny()]


@api_view(["GET"])
def featured_hotels(request):
    hotels = Hotel.objects.select_related("city", "city__country").prefetch_related("rooms").filter(status="active", is_featured=True).order_by("-review_score")[:8]
    return Response({"hotels": HotelSerializer(hotels, many=True).data})


@api_view(["GET"])
def hotel_detail(request, identifier):
    hotels = Hotel.objects.select_related("city", "city__country").prefetch_related("rooms")
    try:
        lookup = Q(id=uuid.UUID(identifier))
    except ValueError:
        lookup = Q(slug=identifier)
    hotel = get_object_or_404(hotels.filter(status="active"), lookup)
    reviews = Review.objects.select_related("user").filter(hotel=hotel, status="published").order_by("-created_at")
    return Response({"hotel": HotelSerializer(hotel).data, "reviews": ReviewSerializer(reviews, many=True).data})


@api_view(["GET"])
def destinations(request):
    cities = City.objects.select_related("country").annotate(hotel_count=Count("hotels"), starting_price=Min("hotels__base_price")).order_by("-hotel_count")
    return Response({"destinations": DestinationSerializer(cities, many=True).data})


@api_view(["GET"])
def offers(request):
    rows = Offer.objects.select_related("hotel").filter(is_active=True).order_by("-discount_percent")
    payload = [
        {
            "id": row.id,
            "title": row.title,
            "description": row.description,
            "discount_percent": row.discount_percent,
            "hotel_name": row.hotel.name,
            "cover_image": row.hotel.cover_image,
        }
        for row in rows
    ]
    return Response({"offers": payload})


class BookingListCreateView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        bookings = Booking.objects.select_related("hotel", "room").filter(user=request.user).order_by("-created_at")
        return Response({"bookings": BookingSerializer(bookings, many=True).data})

    def post(self, request):
        serializer = BookingCreateSerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        booking = serializer.save()
        Notification.objects.create(
            user=request.user,
            type="booking_confirmation",
            title="Booking request confirmed",
            body=f"Your booking request for {booking.hotel.name} has been recorded.",
        )
        return Response({"booking": BookingSerializer(booking).data}, status=status.HTTP_201_CREATED)


@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def my_bookings(request):
    bookings = Booking.objects.select_related("hotel", "room").filter(user=request.user).order_by("-created_at")
    return Response({"bookings": BookingSerializer(bookings, many=True).data})


@api_view(["PATCH"])
@permission_classes([permissions.IsAuthenticated])
def cancel_booking(request, booking_id):
    booking = get_object_or_404(Booking, id=booking_id, user=request.user, status__in=["pending", "confirmed"])
    booking.status = "cancelled"
    booking.save(update_fields=["status"])
    return Response({"booking": BookingSerializer(booking).data})


@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def invoice(request, booking_id):
    booking = get_object_or_404(Booking.objects.select_related("hotel", "room"), id=booking_id, user=request.user)
    data = BookingSerializer(booking).data
    data["number"] = f"HB-{str(booking.id)[:8].upper()}"
    return Response({"invoice": data})


@api_view(["POST"])
@permission_classes([permissions.IsAuthenticated])
def stripe_intent(request):
    booking = get_object_or_404(Booking, id=request.data.get("bookingId"), user=request.user)
    return Response({"provider": "stripe", "configured": False, "amount": booking.total, "message": "Stripe keys are required before live card payments are enabled."})


@api_view(["POST"])
@permission_classes([permissions.IsAuthenticated])
def paypal_order(request):
    booking = get_object_or_404(Booking, id=request.data.get("bookingId"), user=request.user)
    return Response({"provider": "paypal", "configured": False, "amount": booking.total, "currency": "USD", "message": "PayPal credentials are required before live payments are enabled."})


@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def payment_history(request):
    payments = Payment.objects.filter(user=request.user).order_by("-created_at")
    return Response({"payments": PaymentSerializer(payments, many=True).data})


@api_view(["POST", "DELETE", "GET"])
@permission_classes([permissions.IsAuthenticated])
def favorites(request, hotel_id=None):
    if request.method == "GET":
        hotels = Hotel.objects.filter(favorited_by__user=request.user)
        return Response({"hotels": HotelSerializer(hotels, many=True).data})
    hotel = get_object_or_404(Hotel, id=hotel_id)
    if request.method == "POST":
        Favorite.objects.get_or_create(user=request.user, hotel=hotel)
    else:
        Favorite.objects.filter(user=request.user, hotel=hotel).delete()
    return Response(status=status.HTTP_204_NO_CONTENT)


@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def notifications(request):
    rows = Notification.objects.filter(user=request.user).order_by("-created_at")[:50]
    return Response({"notifications": NotificationSerializer(rows, many=True).data})


@api_view(["GET"])
@permission_classes([IsManagerOrAdmin])
def manager_summary(request):
    hotels = Hotel.objects.all() if request.user.role == "admin" else Hotel.objects.filter(manager=request.user)
    bookings = Booking.objects.filter(hotel__in=hotels)
    summary = {
        "hotels": hotels.count(),
        "bookings": bookings.count(),
        "revenue": bookings.aggregate(total=Sum("total"))["total"] or 0,
        "rating": hotels.aggregate(avg=Avg("review_score"))["avg"] or 0,
    }
    recent = bookings.select_related("hotel").order_by("-created_at")[:8]
    return Response({"summary": summary, "recentBookings": BookingSerializer(recent, many=True).data})


@api_view(["GET"])
@permission_classes([IsAdminRole])
def admin_summary(request):
    summary = {
        "users": User.objects.count(),
        "hotels": Hotel.objects.count(),
        "bookings": Booking.objects.count(),
        "revenue": Booking.objects.aggregate(total=Sum("total"))["total"] or 0,
        "payments": Payment.objects.filter(status="succeeded").count(),
    }
    return Response({"summary": summary, "activities": list(AuditLog.objects.order_by("-created_at").values()[:10])})
