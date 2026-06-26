from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import (
    AuditLog,
    Booking,
    City,
    Country,
    Coupon,
    Favorite,
    Hotel,
    Invoice,
    Message,
    Notification,
    Offer,
    Payment,
    Review,
    Room,
    Setting,
    User,
)


@admin.register(User)
class HotelBookerUserAdmin(UserAdmin):
    model = User
    list_display = ("email", "full_name", "role", "is_staff", "is_suspended")
    ordering = ("email",)
    fieldsets = UserAdmin.fieldsets + (("Hotel Booker", {"fields": ("full_name", "role", "phone", "avatar", "preferred_language", "preferred_currency", "is_suspended")}),)
    add_fieldsets = UserAdmin.add_fieldsets + (("Hotel Booker", {"fields": ("email", "full_name", "role")}),)


for model in [Country, City, Hotel, Room, Coupon, Booking, Payment, Review, Favorite, Message, Notification, Invoice, Offer, AuditLog, Setting]:
    admin.site.register(model)
