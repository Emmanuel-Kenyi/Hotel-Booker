from datetime import date, timedelta

from django.core.management.base import BaseCommand

from booking.models import City, Country, Coupon, Hotel, Offer, Review, Room, Setting, User


SSP_PER_USD = 2290.94


def ssp_to_usd(amount):
    return round(amount / SSP_PER_USD)


HOTEL_IMAGES = [
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1590490359683-658d3d23f972?auto=format&fit=crop&w=1400&q=80",
]

ROOM_IMAGES = [
    "https://images.unsplash.com/photo-1590490359683-658d3d23f972?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
]

HOTELS = [
    {
        "external_id": "juba-hotel-01",
        "name": "Radisson Blu Hotel, Juba",
        "star_rating": 5,
        "tier_category": "Luxury & Five-Star",
        "address": "Nimule Street, Hai Malakal, Juba",
        "description": "South Sudan's first internationally branded 5-star luxury hotel, located centrally in the city's rapidly growing business district. Known for modern premium security and style.",
        "highlights": [
            "Largest dynamic conference and meeting facilities in Juba",
            "Sophisticated 13th-floor Sky Bar overlooking the city skyline",
            "Comprehensive wellness center with an upscale therapeutic spa",
        ],
        "amenities": ["Free high-speed Wi-Fi", "Massive outdoor swimming pool", "Fully equipped fitness gym", "Complimentary airport shuttle", "Multiple specialized dining venues", "24-hour business center"],
        "contact": {"phone": "+211 921 988 000", "email": "info.juba@radissonblu.com", "website": "https://radissonhotels.com"},
        "base_price": ssp_to_usd(360000),
    },
    {
        "external_id": "juba-hotel-02",
        "name": "The Pyramid Continental Hotel",
        "star_rating": 5,
        "tier_category": "Luxury & Five-Star",
        "address": "Nimule Street, City Center, Juba",
        "description": "An aristocratic five-star hotel celebrated for its elegant architecture, expansive elite accommodations, and prominent sweeping views of the historic White Nile River.",
        "highlights": ["Aristocratic 5-star atmosphere tailored for VIP foreign delegates", "Rooftop sky lounge bar offering premium mixology", "Renowned fine-dining menus featuring multi-continental dishes"],
        "amenities": ["Luxury wellness spa and sauna", "Large open-air swimming pool", "Free airport passenger transfers", "Complimentary breakfast buffet", "High-security electronic gate entries", "Advanced business workspaces"],
        "contact": {"phone": "+211 924 001 257", "email": "info@pyramidcontinentalhotel.com", "website": "http://pyramidcontinentalhotel.com"},
        "base_price": ssp_to_usd(340000),
    },
    {
        "external_id": "juba-hotel-03",
        "name": "Royal Palace Hotel",
        "star_rating": 4,
        "tier_category": "Premium & Business",
        "address": "Central Corporate District, City Center, Juba",
        "description": "A premier corporate business hub heavily frequented by international agencies for high-level workshops, summits, and institutional conferences.",
        "highlights": ["Top-tier customized corporate workshop and banquet setups", "Vibrant poolside bar serving local and international cocktails", "Highly praised in-house kitchen specialized in catering large groups"],
        "amenities": ["Outdoor swimming pool", "Relaxing hot tub and jacuzzi area", "Modern cardiovascular fitness gym", "Free coordinated airport transit", "Complimentary hot breakfast daily", "Full room service delivery"],
        "contact": {"phone": "Contact property upon booking request", "email": "Contact property upon booking request", "website": "Contact property via regional travel aggregators"},
        "base_price": ssp_to_usd(260000),
    },
    {
        "external_id": "juba-hotel-04",
        "name": "Glory Regency Hotel",
        "star_rating": 4,
        "tier_category": "Premium & Business",
        "address": "Kololo Area, Thongping, Juba",
        "description": "A highly secure, tranquil hotel positioned closely to major government landmarks. Celebrated widely for its pristine rooms and personalized guest hospitality.",
        "highlights": ["Proximity to the historic John Garang Memorial site", "Unique wellness spa featuring an authentic Turkish hammam", "Beautifully manicured open-air garden restaurant"],
        "amenities": ["Outdoor freshwater pool", "Traditional therapeutic steam sauna", "State-of-the-art conditioning gym", "Free high-capacity Wi-Fi access", "24/7 dedicated room service", "Flatscreen TVs with international news networks"],
        "contact": {"phone": "+211 928 822 870", "email": "reservation@gloryregencyhotel.com", "website": "https://gloryregencyhotel.com"},
        "base_price": ssp_to_usd(235000),
    },
    {
        "external_id": "juba-hotel-05",
        "name": "Panorama Portico Hotel",
        "star_rating": 4,
        "tier_category": "Premium & Business",
        "address": "P.O. Box 337, Hai Amarat, Juba",
        "description": "Strategically localized short distance from the airport tarmac. Delivers an immaculate, modern aesthetic designed strictly for the comfort of global corporate commuters.",
        "highlights": ["Seamless and highly convenient airport runway accessibility", "Private balcony view access embedded in standard rooms", "Reliable and lightning-fast enterprise-grade wireless networks"],
        "amenities": ["Fully loaded physical health center", "On-site gourmet restaurant and bar", "Daily international breakfast layout", "24-hour kitchen line service", "Ample secured parking bays", "Dedicated WhatsApp guest support hotline"],
        "contact": {"phone": "+211 911 007 799", "email": "booking@panoramaportico.com", "website": "https://panoramaportico.com"},
        "base_price": ssp_to_usd(220000),
    },
    {
        "external_id": "juba-hotel-06",
        "name": "Palm Africa Hotel",
        "star_rating": 3,
        "tier_category": "Premium & Business",
        "address": "May Street, Near Juba Stadium, Juba",
        "description": "A favored property combining reliable high-capacity corporate amenities with highly optimized, value-driven competitive night rates.",
        "highlights": ["Exceptional corporate pricing value ratios within Juba's center", "Renowned internal dining menu specializing in premium Ethiopian cuisine", "Excellent local neighborhood proximity to Juba Stadium"],
        "amenities": ["Powerful individual climate control A/C", "Corporate-ready boardrooms and desks", "On-site weight training gym facility", "In-house laundry and dry-cleaning options", "Dedicated security details", "Airport shuttle vans"],
        "contact": {"phone": "Contact property upon reservation", "email": "Contact property upon reservation", "website": "http://palmafricahotel.com"},
        "base_price": ssp_to_usd(145000),
    },
    {
        "external_id": "juba-hotel-07",
        "name": "Acacia Village",
        "star_rating": 4,
        "tier_category": "Resort & Unique Stays",
        "address": "Mundri Road, Outskirts Greenbelt, Juba",
        "description": "An eco-friendly, heavily fortified luxury country club compound. Offers lush vegetative surroundings tailored for long-term expatriates, compound living, and families.",
        "highlights": ["Beautifully manicured landscaping acting as a peaceful city hideaway", "Spacious standalone private brick bungalow cottages", "Excellent athletic recreational facilities rare to the region"],
        "amenities": ["Full-sized tennis courts", "Professional badminton courts", "Private compound swimming pool", "Premium luxury garden spa spaces", "High-end independent en-suite bathrooms", "Top-tier perimeter fencing and armed security staff"],
        "contact": {"phone": "Contact community management via site link", "email": "Contact community management via site link", "website": "http://acaciavillage.com"},
        "base_price": ssp_to_usd(280000),
    },
    {
        "external_id": "juba-hotel-08",
        "name": "AFEX Rivercamp",
        "star_rating": 3,
        "tier_category": "Resort & Unique Stays",
        "address": "Stadium Road, Nile River Bank, Juba",
        "description": "The quintessential social and living hub for NGO leaders, international humanitarian workers, and wilderness travelers looking for a unique, lively community atmosphere.",
        "highlights": ["Stunning, unobstructed, sweeping panoramic views of the White Nile", "Highly social, vibrant riverside outdoor bar and deck restaurant", "Relaxed, collaborative safari-style environment"],
        "amenities": ["Individual secure air-conditioned living cabins", "Private inside bathrooms", "In-cabin personal mini-fridges", "Consistent electrical power back-ups", "High-speed satellite internet connections", "Comprehensive multi-layer security grid"],
        "contact": {"phone": "Contact operations office directly on web portal", "email": "Contact operations office directly on web portal", "website": "http://river-camp.com"},
        "base_price": ssp_to_usd(135000),
    },
]


class Command(BaseCommand):
    help = "Seed Juba-only South Sudan Hotel Booker demo data."

    def handle(self, *args, **options):
        Country.objects.exclude(code="SS").delete()
        Country.objects.filter(code="SS").delete()

        south_sudan = Country.objects.create(name="South Sudan", code="SS", currency="USD")
        juba = City.objects.create(
            country=south_sudan,
            slug="juba",
            name="Juba",
            image_url=HOTEL_IMAGES[0],
        )

        customer = self.user("customer@hotelbooker.test", "Amina Booker", "customer")
        manager = self.user("manager@hotelbooker.test", "Musa Manager", "manager")
        self.user("admin@hotelbooker.test", "South Sudan Admin", "admin")

        Hotel.objects.all().delete()
        Coupon.objects.exclude(code__in=["JUBA10", "JUBA25"]).delete()

        for index, item in enumerate(HOTELS):
            hotel = Hotel.objects.create(
                manager=manager,
                city=juba,
                name=item["name"],
                slug=item["name"].lower().replace(",", "").replace("&", "and").replace(" ", "-"),
                description=item["description"],
                address=item["address"],
                hotel_type=self.hotel_type(item),
                star_rating=item["star_rating"],
                review_score=round(4.5 + min(index, 4) * 0.08, 1),
                review_count=120 + index * 47,
                base_price=item["base_price"],
                cover_image=HOTEL_IMAGES[index],
                gallery=[HOTEL_IMAGES[(index + 1) % len(HOTEL_IMAGES)], HOTEL_IMAGES[(index + 2) % len(HOTEL_IMAGES)]],
                amenities=item["amenities"],
                policies={
                    "checkIn": "14:00",
                    "checkOut": "11:00",
                    "currency": "USD",
                    "externalId": item["external_id"],
                    "tierCategory": item["tier_category"],
                    "highlights": item["highlights"],
                    "contact": item["contact"],
                },
                is_featured=True,
            )
            room_name = self.room_name(item)
            Room.objects.create(
                hotel=hotel,
                name=room_name,
                description=f"{room_name} at {item['name']}, designed for secure and comfortable Juba stays.",
                room_type=self.room_type(item),
                size_sqm=52 if item["star_rating"] == 5 else 46 if "Resort" in item["tier_category"] else 38,
                bed_type="Queen" if "Resort" in item["tier_category"] else "King",
                max_guests=4 if "Resort" in item["tier_category"] else 2,
                price_per_night=item["base_price"],
                available_units=8,
                facilities=["Air conditioning", "Workspace", "Smart TV", "Private bathroom", "Backup power"],
                images=[ROOM_IMAGES[index % len(ROOM_IMAGES)]],
            )
            Review.objects.create(
                user=customer,
                hotel=hotel,
                title="Excellent Juba stay",
                rating=5,
                body="Smooth check-in, secure property, and warm South Sudanese service.",
                is_verified=True,
            )
            Offer.objects.create(
                hotel=hotel,
                title="Juba seasonal escape",
                description="Save on selected Juba stays.",
                discount_percent=15,
                starts_at=date.today(),
                ends_at=date.today() + timedelta(days=60),
            )

        Coupon.objects.update_or_create(code="JUBA10", defaults={"description": "Juba stay discount", "discount_type": "percent", "discount_value": 10})
        Coupon.objects.update_or_create(code="JUBA25", defaults={"description": "Juba seasonal offer", "discount_type": "fixed", "discount_value": ssp_to_usd(25000)})
        Setting.objects.update_or_create(key="currencies", defaults={"value": ["USD"]})
        Setting.objects.update_or_create(key="languages", defaults={"value": ["en", "ar"]})
        self.stdout.write(self.style.SUCCESS("Juba-only South Sudan demo data seeded."))

    def hotel_type(self, item):
        if "Resort" in item["tier_category"]:
            return "resort"
        return "luxury" if item["star_rating"] == 5 else "business"

    def room_name(self, item):
        if "Luxury" in item["tier_category"]:
            return "Executive King Suite"
        if "Resort" in item["tier_category"]:
            return "Private Stay Room"
        return "Business Deluxe Room"

    def room_type(self, item):
        if "Luxury" in item["tier_category"]:
            return "suite"
        if "Resort" in item["tier_category"]:
            return "unique"
        return "deluxe"

    def user(self, email, full_name, role):
        user, created = User.objects.get_or_create(email=email, defaults={"full_name": full_name, "role": role, "preferred_currency": "USD"})
        user.preferred_currency = "USD"
        if created:
            user.set_password("Password123!")
        user.save()
        return user
