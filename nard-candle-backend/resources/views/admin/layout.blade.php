<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
    <title>@yield('title', 'Nard Candles Atelier — Admin')</title>
    <link href="{{ asset('/NardAdmin/css/sb-admin-2.css') }}" rel="stylesheet">
    <link href="/NardAdmin/vendor/fontawesome-free/css/all.min.css" rel="stylesheet" type="text/css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <style>
        :root {
            --nard-admin-bg: #f7f3ee;
            --nard-admin-surface: #ffffff;
            --nard-admin-ink: #221b16;
            --nard-admin-muted: #6e5f53;
            --nard-admin-accent: #ac805d;
            --nard-admin-accent-dark: #8a5b3c;
            --nard-admin-espresso: #1f1813;
            --nard-admin-border: rgba(172, 128, 93, 0.22);
        }

        body {
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            background-color: var(--nard-admin-bg);
            color: var(--nard-admin-ink);
            margin: 0;
        }

        h1, h2, h3, .h1, .h2, .h3, .sidebar-brand-text {
            font-family: 'Playfair Display', Georgia, serif;
            color: var(--nard-admin-ink);
        }

        .nard-admin-shell {
            display: flex;
            min-height: 100vh;
            width: 100%;
        }

        .nard-admin-sidebar-col {
            width: 240px;
            flex-shrink: 0;
            background: linear-gradient(180deg, #1d1611 0%, #2c221b 100%);
            border-right: 1px solid rgba(201, 152, 109, 0.16);
        }

        .nard-admin-main-col {
            flex: 1;
            min-width: 0;
            display: flex;
            flex-direction: column;
            background-color: var(--nard-admin-bg);
        }

        .nard-admin-content {
            flex: 1;
            padding: 1.75rem 2rem 3rem;
        }

        .card {
            border: 1px solid var(--nard-admin-border) !important;
            border-radius: 16px !important;
            box-shadow: 0 10px 28px rgba(34, 27, 22, 0.05) !important;
            overflow: hidden;
        }

        .card-header {
            background-color: #fbf8f4 !important;
            border-bottom: 1px solid var(--nard-admin-border) !important;
        }

        .card-header.bg-primary,
        .modal-header.bg-primary {
            background: linear-gradient(135deg, #2c221b, #433227) !important;
            color: #ffffff !important;
            border-bottom: none !important;
        }

        .modal-header.bg-warning {
            background: linear-gradient(135deg, #ac805d, #8a5b3c) !important;
            color: #ffffff !important;
        }

        .modal-content {
            border-radius: 18px !important;
            border: 1px solid var(--nard-admin-border) !important;
            overflow: hidden;
        }

        .text-primary {
            color: var(--nard-admin-accent-dark) !important;
        }

        .border-left-primary {
            border-left: 0.28rem solid var(--nard-admin-accent) !important;
        }

        .border-left-success {
            border-left: 0.28rem solid #5f7a63 !important;
        }

        .border-left-info {
            border-left: 0.28rem solid #8a5b3c !important;
        }

        .border-left-warning {
            border-left: 0.28rem solid #c79557 !important;
        }

        .btn-primary {
            background: linear-gradient(135deg, #ac805d, #8a5b3c) !important;
            border-color: #8a5b3c !important;
            color: #ffffff !important;
            border-radius: 999px !important;
            padding-left: 1.15rem;
            padding-right: 1.15rem;
            font-weight: 600;
            box-shadow: 0 6px 16px rgba(138, 91, 60, 0.22);
        }

        .btn-primary:hover {
            filter: brightness(1.06);
        }

        .btn-success {
            background-color: #4f6b56 !important;
            border-color: #4f6b56 !important;
            border-radius: 999px !important;
            font-weight: 600;
        }

        .btn-warning {
            background-color: #ac805d !important;
            border-color: #ac805d !important;
            color: #ffffff !important;
            border-radius: 999px !important;
            font-weight: 600;
        }

        .btn-danger {
            border-radius: 999px !important;
            font-weight: 600;
        }

        .btn-secondary {
            border-radius: 999px !important;
        }

        .table {
            background: #ffffff;
            border-radius: 14px;
            overflow: hidden;
        }

        .table .thead-dark th,
        .table .thead-light th {
            background-color: #2c221b !important;
            color: #f8f3ec !important;
            border-color: #3f3127 !important;
            font-weight: 600;
            font-size: 0.85rem;
            letter-spacing: 0.04em;
            text-transform: uppercase;
        }

        .table td {
            vertical-align: middle !important;
            border-color: rgba(172, 128, 93, 0.14) !important;
        }

        .pagination .page-item.active .page-link {
            background-color: var(--nard-admin-accent-dark) !important;
            border-color: var(--nard-admin-accent-dark) !important;
        }

        .pagination .page-link {
            color: var(--nard-admin-accent-dark);
        }

        .form-control:focus {
            border-color: var(--nard-admin-accent) !important;
            box-shadow: 0 0 0 0.2rem rgba(172, 128, 93, 0.22) !important;
        }

        @media (max-width: 768px) {
            .nard-admin-shell {
                flex-direction: column;
            }
            .nard-admin-sidebar-col {
                width: 100%;
                min-height: auto;
            }
            .nard-admin-content {
                padding: 1.25rem 1rem 2.5rem;
            }
        }
    </style>
</head>
<body id="page-top">
    <div class="nard-admin-shell">
        <div class="nard-admin-sidebar-col" id="nardSidebarWrap">
            @include('admin.partials.sidebar')
        </div>

        <div class="nard-admin-main-col">
            @include('admin.partials.topbar')

            <main class="nard-admin-content">
                @if (session('success'))
                    <div class="alert alert-success alert-dismissible fade show shadow-sm mb-4" role="alert">
                        {{ session('success') }}
                        <button type="button" class="close" data-dismiss="alert" aria-label="Close">
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </div>
                @endif

                @if ($errors->any())
                    <div class="alert alert-danger alert-dismissible fade show shadow-sm mb-4" role="alert">
                        <strong>Please check the following:</strong>
                        <ul class="mb-0 mt-1">
                            @foreach ($errors->all() as $error)
                                <li>{{ $error }}</li>
                            @endforeach
                        </ul>
                        <button type="button" class="close" data-dismiss="alert" aria-label="Close">
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </div>
                @endif

                @yield('content')
            </main>

            @include('admin.partials.footer')
        </div>
    </div>

    <!-- Logout Modal-->
    <div class="modal fade" id="logoutModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog" role="document">
            <div class="modal-content">
                <div class="modal-header bg-primary text-white">
                    <h5 class="modal-title" id="exampleModalLabel">Ready to Leave?</h5>
                    <button class="close text-white" type="button" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">Select "Logout" below if you are ready to end your current session.</div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" type="button" data-dismiss="modal">Cancel</button>
                    <form method="POST" action="{{ route('logout') }}" class="inline">
                        @csrf
                        <button type="submit" class="btn btn-primary">Logout</button>
                    </form>
                </div>
            </div>
        </div>
    </div>

    <!-- Core Scripts -->
    <script src="{{ asset('/NardAdmin/vendor/jquery/jquery.min.js') }}"></script>
    <script src="{{ asset('/NardAdmin/vendor/bootstrap/js/bootstrap.bundle.min.js') }}"></script>
    <script src="{{ asset('/NardAdmin/vendor/jquery-easing/jquery.easing.min.js') }}"></script>
    <script src="{{ asset('/NardAdmin/js/sb-admin-2.js') }}"></script>

    <!-- Chart.js -->
    <script src="{{ asset('/NardAdmin/vendor/chart.js/Chart.min.js') }}"></script>

    <!-- Custom Scripts -->
    @yield('scripts')
    @stack('scripts')
</body>
</html>
