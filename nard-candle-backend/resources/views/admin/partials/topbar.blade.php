<nav class="navbar navbar-expand navbar-light topbar sticky-top px-4" style="background: rgba(251, 248, 244, 0.94); backdrop-filter: blur(12px); border-bottom: 1px solid rgba(172, 128, 93, 0.18); z-index: 20;">
    <button id="sidebarToggleTop" class="btn btn-link d-md-none rounded-circle mr-3" type="button" onclick="document.getElementById('nardSidebarWrap')?.classList.toggle('d-none')" style="color: #8a5b3c;">
        <i class="fa fa-bars"></i>
    </button>

    <div class="d-none d-sm-flex align-items-center">
        <span class="badge px-3 py-2" style="background: rgba(172, 128, 93, 0.14); color: #8a5b3c; border-radius: 999px; font-weight: 600; letter-spacing: 0.04em;">
            Atelier Operations · ETB (Birr)
        </span>
    </div>

    <!-- Topbar Navbar -->
    <ul class="navbar-nav ml-auto align-items-center">
        @if (env('FRONTEND_URL'))
            <li class="nav-item mr-3 d-none d-md-block">
                <a href="{{ env('FRONTEND_URL') }}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-secondary" style="border-radius: 999px; border-color: rgba(172, 128, 93, 0.45); color: #6e462d;">
                    <i class="fas fa-external-link-alt mr-1"></i> Storefront
                </a>
            </li>
        @endif

        <!-- Nav Item - Messages -->
        <li class="nav-item dropdown no-arrow mx-1">
            <a class="nav-link dropdown-toggle" href="#" id="messagesDropdown" role="button"
               data-toggle="dropdown" aria-haspopup="true" aria-expanded="false" style="color: #5c4d42;">
                <i class="fas fa-envelope fa-fw"></i>
                <span class="badge badge-danger badge-counter">{{ $recentMessages->count() }}</span>
            </a>

            <div class="dropdown-list dropdown-menu dropdown-menu-right shadow animated--grow-in"
                 aria-labelledby="messagesDropdown">
                <h6 class="dropdown-header" style="background: #2c221b; border-color: #2c221b;">
                    Message Center
                </h6>

                @forelse ($recentMessages as $message)
                    <a class="dropdown-item d-flex align-items-center" href="{{ route('admin.message.show', $message->id) }}">
                        <div class="dropdown-list-image mr-3">
                            <img class="rounded-circle" src="{{ asset('assets/user.jpg') }}" alt="User">
                            <div class="status-indicator bg-success"></div>
                        </div>
                        <div class="font-weight-bold">
                            <div class="text-truncate">
                                {{ Str::limit($message->message, 40) }}
                            </div>
                            <div class="small text-gray-500">
                                {{ $message->name ?? 'User' }} · {{ $message->created_at->diffForHumans() }}
                            </div>
                        </div>
                    </a>
                @empty
                    <span class="dropdown-item text-center small text-gray-500">
                        No recent messages
                    </span>
                @endforelse

                <a class="dropdown-item text-center small text-gray-500" href="{{ route('admin.message.index') }}">
                    Read All Messages
                </a>
            </div>
        </li>

        <!-- Nav Item - User Information -->
        <li class="nav-item dropdown no-arrow">
            <a class="nav-link dropdown-toggle d-flex align-items-center" href="#" id="userDropdown" role="button"
                data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                <span class="mr-2 d-none d-lg-inline small" style="color: #221b16; font-weight: 600;">
                    {{ auth()->user()->first_name ?? 'Admin' }}
                </span>
                <img class="img-profile rounded-circle"
                    src="{{ asset('assets/user.jpg') }}"
                    alt="Admin Avatar"
                    style="width: 34px; height: 34px; object-fit: cover; border: 1.5px solid rgba(172, 128, 93, 0.55);">
            </a>
            <div class="dropdown-menu dropdown-menu-right shadow animated--grow-in"
                aria-labelledby="userDropdown">
                <a class="dropdown-item" href="{{ route('admin.profile') }}">
                    <i class="fas fa-user fa-sm fa-fw mr-2 text-gray-400"></i>
                    Profile
                </a>
                <div class="dropdown-divider"></div>
                <a class="dropdown-item" href="#" data-toggle="modal" data-target="#logoutModal">
                    <i class="fas fa-sign-out-alt fa-sm fa-fw mr-2 text-gray-400"></i>
                    Logout
                </a>
            </div>
        </li>
    </ul>
</nav>
