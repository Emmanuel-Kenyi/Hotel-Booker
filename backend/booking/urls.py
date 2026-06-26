from django.urls import path

from . import views

urlpatterns = [
    path("health", views.health),
    path("auth/register", views.RegisterView.as_view()),
    path("auth/login", views.LoginView.as_view()),
    path("auth/me", views.me),
    path("hotels", views.HotelListView.as_view()),
    path("hotels/featured", views.featured_hotels),
    path("hotels/<str:identifier>", views.hotel_detail),
    path("destinations", views.destinations),
    path("offers", views.offers),
    path("bookings", views.BookingListCreateView.as_view()),
    path("bookings/my", views.my_bookings),
    path("bookings/<uuid:booking_id>/cancel", views.cancel_booking),
    path("bookings/<uuid:booking_id>/invoice", views.invoice),
    path("payments/stripe-intent", views.stripe_intent),
    path("payments/paypal-order", views.paypal_order),
    path("payments/history", views.payment_history),
    path("favorites", views.favorites),
    path("favorites/<uuid:hotel_id>", views.favorites),
    path("notifications", views.notifications),
    path("manager/summary", views.manager_summary),
    path("admin/summary", views.admin_summary),
]
