from rest_framework.permissions import BasePermission, SAFE_METHODS


class IsAdmin(BasePermission):
    """Allow only admin users."""

    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == "admin"


class IsRestaurantOwner(BasePermission):
    """Allow only restaurant owners."""

    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == "restaurant_owner"


class IsCustomer(BasePermission):
    """Allow only customers."""

    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == "customer"


class ReadOnly(BasePermission):
    """Allow read-only requests for everyone."""

    def has_permission(self, request, view):
        return request.method in SAFE_METHODS
