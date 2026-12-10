<aside class="nard-sidebar">
    <ul class="navbar-nav sidebar sidebar-dark accordion" id="accordionSidebar" style="width: 100%; background: transparent;">

        <!-- Sidebar - Brand -->
        <a class="sidebar-brand d-flex align-items-center justify-content-start py-4 px-3" href="{{ route('dashboard') }}" style="text-decoration: none;">
            <div class="sidebar-brand-icon">
                <img src="{{ asset('assets/logo.png') }}" alt="Nard Candles Logo" class="brand-logo">
            </div>
            <div class="sidebar-brand-text ml-2" style="color: #f6efe7; font-size: 1rem; letter-spacing: 0.08em;">NARD CANDLES</div>
        </a>

        <hr class="sidebar-divider my-0">

        <!-- Nav Item - Dashboard -->
        <li class="nav-item {{ request()->routeIs('dashboard') ? 'active' : '' }}">
            <a class="nav-link" href="{{ route('dashboard') }}">
                <i class="fas fa-fw fa-chart-line"></i>
                <span>Dashboard</span>
            </a>
        </li>

        <hr class="sidebar-divider">

        <!-- Nav Item - Product -->
        <li class="nav-item {{ request()->routeIs('admin.product*') ? 'active' : '' }}">
            <a class="nav-link" href="{{ route('admin.product') }}">
                <i class="fas fa-fw fa-fire"></i>
                <span>Product Management</span>
            </a>
        </li>

        <!-- Nav Item - Order -->
        <li class="nav-item {{ request()->routeIs('admin.checkin') || request()->routeIs('custom-orders.*') ? 'active' : '' }}">
            <a class="nav-link collapsed" href="#" data-toggle="collapse" data-target="#collapseOrder" aria-expanded="false">
                <i class="fas fa-fw fa-shopping-bag"></i>
                <span>Order Management</span>
            </a>
            <div id="collapseOrder" class="collapse {{ request()->routeIs('admin.checkin') || request()->routeIs('custom-orders.*') ? 'show' : '' }}" data-parent="#accordionSidebar">
                <div class="collapse-inner rounded">
                    <h6 class="collapse-header">Order Options:</h6>
                    <a class="collapse-item" href="{{ route('admin.checkin') }}">Order Check-in</a>
                    <a class="collapse-item" href="{{ route('custom-orders.index') }}">Custom Orders</a>
                </div>
            </div>
        </li>

        <!-- Nav Item - Home -->
        <li class="nav-item {{ request()->routeIs('admin.promotions.*') || request()->routeIs('admin.featured-products.*') || request()->routeIs('admin.youtube-videos.*') ? 'active' : '' }}">
            <a class="nav-link collapsed" href="#" data-toggle="collapse" data-target="#collapseHome" aria-expanded="false">
                <i class="fas fa-fw fa-home"></i>
                <span>Home Configurations</span>
            </a>
            <div id="collapseHome" class="collapse {{ request()->routeIs('admin.promotions.*') || request()->routeIs('admin.featured-products.*') || request()->routeIs('admin.youtube-videos.*') ? 'show' : '' }}" data-parent="#accordionSidebar">
                <div class="collapse-inner rounded">
                    <h6 class="collapse-header">Storefront Sections:</h6>
                    <a class="collapse-item" href="{{ route('admin.promotions.index') }}">Promotion Banner</a>
                    <a class="collapse-item" href="{{ route('admin.featured-products.index') }}">Featured Candles</a>
                    <a class="collapse-item" href="{{ route('admin.youtube-videos.index') }}">Video Showcase</a>
                </div>
            </div>
        </li>

        <!-- Nav Item - Post -->
        <li class="nav-item {{ request()->routeIs('admin.post*') ? 'active' : '' }}">
            <a class="nav-link" href="{{ route('admin.post') }}">
                <i class="fas fa-fw fa-feather-alt"></i>
                <span>Journal &amp; Blog Posts</span>
            </a>
        </li>

        <!-- Nav Item - Message -->
        <li class="nav-item {{ request()->routeIs('admin.message.*') ? 'active' : '' }}">
            <a class="nav-link" href="{{ route('admin.message.index') }}">
                <i class="fas fa-fw fa-envelope"></i>
                <span>Messages</span>
            </a>
        </li>

    </ul>
</aside>

<style>
    .nard-sidebar {
        padding: 0.5rem 0.65rem 2rem;
        position: sticky;
        top: 0;
    }

    .nard-sidebar .nav-item {
        margin: 0.2rem 0;
        width: 100%;
    }

    .nard-sidebar .nav-link {
        color: rgba(246, 239, 231, 0.82) !important;
        padding: 0.78rem 0.9rem !important;
        border-radius: 10px;
        width: 100% !important;
        text-align: left !important;
        font-size: 0.9rem;
        font-weight: 500;
        transition: background-color 0.2s ease, color 0.2s ease;
    }

    .nard-sidebar .nav-link i {
        color: #c9986d !important;
        margin-right: 0.55rem;
    }

    .nard-sidebar .nav-link:hover,
    .nard-sidebar .nav-item.active > .nav-link {
        background: rgba(172, 128, 93, 0.22);
        color: #ffffff !important;
    }

    .nard-sidebar .collapse-inner {
        background: rgba(255, 255, 255, 0.06) !important;
        margin: 0.25rem 0.5rem;
        padding: 0.45rem 0 !important;
        border-radius: 10px;
    }

    .nard-sidebar .collapse-header {
        font-size: 0.7rem;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: rgba(235, 217, 198, 0.58) !important;
        padding: 0.35rem 1rem !important;
        margin: 0;
    }

    .nard-sidebar .collapse-inner a {
        padding: 0.48rem 1rem !important;
        display: block;
        color: rgba(246, 239, 231, 0.84) !important;
        font-size: 0.86rem;
        text-decoration: none;
        transition: color 0.2s ease, background-color 0.2s ease;
    }

    .nard-sidebar .collapse-inner a:hover {
        color: #ffffff !important;
        background: rgba(172, 128, 93, 0.18);
    }

    .nard-sidebar .sidebar-brand-icon img {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: 1.5px solid rgba(201, 152, 109, 0.55);
        object-fit: cover;
    }

    .nard-sidebar .sidebar-divider {
        border-top: 1px solid rgba(246, 239, 231, 0.12);
        margin: 0.75rem 0.5rem;
    }
</style>
