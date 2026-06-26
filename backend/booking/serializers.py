from datetime import date
from decimal import Decimal

from django.contrib.auth import authenticate
from rest_framework import serializers
from rest_framework_simplejwt.tokens import RefreshToken

from .models import Booking, City, Coupon, Favorite, Hotel, Notification, Payment, Review, Room, User


def user_payload(user):
    return {
        "id": str(user.id),
        "fullName": user.full_name,
        "email": user.email,
        "role": user.role,
        "avatarUrl": user.avatar.url if user.avatar else None,
        "preferredCurrency": user.preferred_currency,
        "preferredLanguage": user.preferred_language,
    }


def token_for(user):
    refresh = RefreshToken.for_user(user)
    return str(refresh.access_token)


class RegisterSerializer(serializers.Serializer):
    fullName = serializers.CharField(min_length=2, source="full_name")
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=8)
    role = serializers.ChoiceField(choices=["customer", "manager"], default="customer")

    def create(self, validated_data):
        password = validated_data.pop("password")
        user = User(**validated_data)
        user.set_password(password)
        user.save()
        return user


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        user = authenticate(email=attrs["email"], password=attrs["password"])
        if not user or user.is_suspended:
            raise serializers.ValidationError("Invalid email or password")
        attrs["user"] = user
        return attrs


class RoomSerializer(serializers.ModelSerializer):
    class Meta:
        model = Room
        fields = (
            "id",
            "name",
            "description",
            "room_type",
            "size_sqm",
            "bed_type",
            "max_guests",
            "price_per_night",
            "available_units",
            "facilities",
            "images",
        )


class HotelSerializer(serializers.ModelSerializer):
    rooms = RoomSerializer(many=True, read_only=True)
    city = serializers.CharField(source="city.name", read_only=True)
    country = serializers.CharField(source="city.country.name", read_only=True)
    currency = serializers.CharField(source="city.country.currency", read_only=True)

    class Meta:
        model = Hotel
        fields = (
            "id",
            "name",
            "slug",
            "description",
            "address",
            "latitude",
            "longitude",
            "hotel_type",
            "star_rating",
            "review_score",
            "review_count",
            "base_price",
            "cover_image",
            "gallery",
            "amenities",
            "policies",
            "is_featured",
            "instant_booking",
            "city",
            "country",
            "currency",
            "rooms",
        )


class ReviewSerializer(serializers.ModelSerializer):
    full_name = serializers.CharField(source="user.full_name", read_only=True)
    avatar_url = serializers.SerializerMethodField()

    class Meta:
        model = Review
        fields = ("id", "rating", "title", "body", "photos", "likes", "reply", "is_verified", "created_at", "full_name", "avatar_url")

    def get_avatar_url(self, obj):
        return obj.user.avatar.url if obj.user.avatar else None


class DestinationSerializer(serializers.ModelSerializer):
    country = serializers.CharField(source="country.name")
    hotel_count = serializers.IntegerField()
    starting_price = serializers.DecimalField(max_digits=12, decimal_places=2, allow_null=True)

    class Meta:
        model = City
        fields = ("id", "name", "slug", "image_url", "country", "hotel_count", "starting_price")


class BookingCreateSerializer(serializers.Serializer):
    roomId = serializers.UUIDField()
    checkIn = serializers.DateField()
    checkOut = serializers.DateField()
    guests = serializers.IntegerField(min_value=1)
    promoCode = serializers.CharField(required=False, allow_blank=True)
    specialRequests = serializers.CharField(required=False, allow_blank=True)

    def validate(self, attrs):
        if attrs["checkOut"] <= attrs["checkIn"]:
            raise serializers.ValidationError("Check-out must be after check-in")
        if attrs["checkIn"] < date.today():
            raise serializers.ValidationError("Check-in cannot be in the past")
        return attrs

    def create(self, validated_data):
        user = self.context["request"].user
        room = Room.objects.select_related("hotel").get(id=validated_data["roomId"])
        if validated_data["guests"] > room.max_guests:
            raise serializers.ValidationError("Guest count exceeds room capacity")

        nights = max(1, (validated_data["checkOut"] - validated_data["checkIn"]).days)
        subtotal = Decimal(room.price_per_night) * nights
        coupon = None
        discount = Decimal("0.00")
        code = validated_data.get("promoCode", "").upper()
        if code:
            coupon = Coupon.objects.filter(code=code, is_active=True).first()
            if coupon:
                discount = subtotal * (coupon.discount_value / Decimal("100")) if coupon.discount_type == "percent" else coupon.discount_value

        taxes = subtotal * Decimal("0.12")
        service_fee = subtotal * Decimal("0.05")
        total = max(Decimal("0.00"), subtotal + taxes + service_fee - discount)

        return Booking.objects.create(
            user=user,
            hotel=room.hotel,
            room=room,
            coupon=coupon,
            check_in=validated_data["checkIn"],
            check_out=validated_data["checkOut"],
            guests=validated_data["guests"],
            special_requests=validated_data.get("specialRequests", ""),
            subtotal=subtotal,
            taxes=taxes,
            service_fee=service_fee,
            discount=discount,
            total=total,
            status="confirmed",
        )


class BookingSerializer(serializers.ModelSerializer):
    hotel_name = serializers.CharField(source="hotel.name", read_only=True)
    room_name = serializers.CharField(source="room.name", read_only=True)
    cover_image = serializers.CharField(source="hotel.cover_image", read_only=True)

    class Meta:
        model = Booking
        fields = "__all__"


class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = "__all__"


class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = "__all__"
