from rest_framework.routers import DefaultRouter # type: ignore
from .views import CategoryViewSet, ProductViewSet

router = DefaultRouter()

router.register(r'categories', CategoryViewSet)
router.register(r'products', ProductViewSet)

urlpatterns = router.urls