document.getElementById('header').innerHTML += `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div class="container-fluid">
            <a class="navbar-brand animate__animated animate__fadeInLeft" href="index.html">
               🌍 <span> Spacecore </span>
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navmenu">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navmenu">
                <ul class="navbar-nav mx-auto">
                    <li class="nav-item animate__animated animate__fadeInDown" style="animation-delay: 0.1s">
                        <a class="nav-link " href="index.html">
                            <i class="fas fa-home"></i> Home
                        </a>
                    </li>
                    


                    <li class="nav-item dropdown animate__animated animate__fadeInDown" style="animation-delay: 0.2s">
                        <a class="nav-link dropdown-toggle" href="#" id="planetsDropdown" role="button" data-bs-toggle="dropdown">
                            <i class="fas fa-globe-americas"></i> Planets
                        </a>
                        <ul class="dropdown-menu">
                            <li><a class="dropdown-item" href="mercury.html"><i class="fas fa-circle" style="color: #8c8c8c;"></i> Mercury</a></li>
                            <li><a class="dropdown-item" href="venus.html"><i class="fas fa-circle" style="color: #ffcc66;"></i> Venus</a></li>
                            <li><a class="dropdown-item" href="earth.html"><i class="fas fa-circle" style="color: #4d94ff;"></i> Earth</a></li>
                            <li><a class="dropdown-item" href="mars.html"><i class="fas fa-circle" style="color: var(--mars-red);"></i> Mars</a></li>
                            <li><hr class="dropdown-divider"></li>
                            <li><a class="dropdown-item" href="jupiter.html"><i class="fas fa-circle" style="color: var(--jupiter-brown);"></i> Jupiter</a></li>
                            <li><a class="dropdown-item" href="saturn.html"><i class="fas fa-circle" style="color: var(--saturn-gold);"></i> Saturn</a></li>
                            <li><a class="dropdown-item" href="uranus.html"><i class="fas fa-circle" style="color: #66ccff;"></i> Uranus</a></li>
                            <li><a class="dropdown-item" href="neptune.html"><i class="fas fa-circle" style="color: #3366ff;"></i> Neptune</a></li>
                        </ul>
                    </li>
                    
                    <li class="nav-item dropdown animate__animated animate__fadeInDown" style="animation-delay: 0.3s">
                        <a class="nav-link dropdown-toggle" href="#" id="starsDropdown" role="button" data-bs-toggle="dropdown">
                            <i class="fas fa-star"></i> Stars
                        </a>
                        <ul class="dropdown-menu">
                            <li><a class="dropdown-item" href="sun.html"><i class="fas fa-sun" style="color: #ffcc00;"></i> The Sun</a></li>
                            <li><a class="dropdown-item" href="stellarevolution.html"><i class="fas fa-infinity"></i> Stellar Evolution</a></li>
                            <li><hr class="dropdown-divider"></li>
                            <li><a class="dropdown-item" href="milkyway.html"><i class="fas fa-cloud" style="color: #cc99ff;"></i> Milky Way</a></li>
                            <li><a class="dropdown-item" href="andromeda.html"><i class="fas fa-cloud" style="color: #9966ff;"></i> Andromeda Galaxy</a></li>
                            <li><a class="dropdown-item" href="nebulas.html"><i class="fas fa-cloud" style="color: #ff66cc;"></i> Nebulas</a></li>
                        </ul>
                    </li>
                    
                    <li class="nav-item dropdown animate__animated animate__fadeInDown" style="animation-delay: 0.5s">
                        <a class="nav-link dropdown-toggle" href="#" id="theoriesDropdown" role="button" data-bs-toggle="dropdown">
                            <i class="fas fa-atom"></i> Theories
                        </a>
                        <ul class="dropdown-menu">
                            <li><a class="dropdown-item" href="bigbang.html"><i class="fas fa-expand-alt"></i> Big Bang Theory</a></li>
                            <li><a class="dropdown-item" href="blackhole.html"><i class="fas fa-circle-notch"></i> Black Holes</a></li>
                            <li><a class="dropdown-item" href="evolutionofearth.html"><i class="fas fa-mountain"></i> Evolution of Earth</a></li>
                        </ul>
                    </li>
                    
                    <li class="nav-item animate__animated animate__fadeInDown" style="animation-delay: 0.6s">
                        <a class="nav-link" href="about.html">
                            <i class="fas fa-info-circle"></i> About
                        </a>
                    </li>
                    
                    <li class="nav-item animate__animated animate__fadeInDown" style="animation-delay: 0.7s">
                        <a class="nav-link" href="contact.html">
                            <i class="fas fa-envelope"></i> Contact
                        </a>
                    </li>
                </ul>
                
            </div>
        </div>
    </nav>
`;