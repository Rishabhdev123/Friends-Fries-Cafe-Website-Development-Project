/* Friends & Fries Cafe - Interactive Scripts & Menu Data */
(function (root) {
  'use strict';

  var CAFE_ADDRESS_FULL =
    'Shop A-3 & A-4, Ganesh Park, Opp. Reliance Trendz Showroom, Timber Market Rd, GIDC, Ankleshwar, Gujarat 393002';

  var PLAYLIST_MOODS = [
    {
      id: 'golden-hour',
      title: 'Afternoon Golden Pour',
      tempo: '12:00 PM – 5:00 PM · Acoustic & Indie Soul',
      description:
        'Sunlit acoustic guitars, warm Rhodes chords, and laid-back indie tracks made for iced coffees and slow conversations.',
      tracks: [
        'Khruangbin & Leon Bridges — Texas Sun',
        'Prateek Kuhad — cold/mess (Acoustic)',
        'Men I Trust — Show Me How',
      ],
      pairing: 'Hazelnut Cold Coffee + Lotus Biscoff Cheesecake',
    },
    {
      id: 'evening-hum',
      title: 'Ganesh Park Twilight',
      tempo: '5:30 PM – 8:30 PM · Warm Lo-Fi & R&B',
      description:
        'Mellow Neo-Soul grooves and crisp vinyl beats as friends pull up chairs after college or work.',
      tracks: [
        'Mac Ayres — Easy',
        'Frank Ocean — Pink + White',
        'Anuv Jain — Husn (Unplugged)',
      ],
      pairing: 'Peri Peri Veg Burger + F&F Loaded Fries + Spice Guava Mojito',
    },
    {
      id: 'late-night',
      title: 'After-Hours Comfort',
      tempo: '9:00 PM – 11:30 PM · Chill Electronic & Alt-Pop',
      description:
        'Soft warm sconces, velvet beats, and late-night comfort bites before last call.',
      tracks: [
        'Fred again.. — Delilah (pull me out of this)',
        'The Internet — Hold On',
        'Cigarettes After Sex — Sunsetz',
      ],
      pairing: 'Mexican Fiesta Pizza + Ferrero Rocher Shake',
    },
  ];

  var MENU_ITEMS = [
    // Burgers & Fries
    {
      id: 'bf-1',
      name: 'Peri Peri Veg Burger',
      category: 'burgers-fries',
      priceInr: 120,
      description: 'Crispy herb patty, melted cheddar slice, pickled jalapeños, and smoky peri-peri mayo.',
      highlight: true,
    },
    {
      id: 'bf-2',
      name: 'American Veg Cheese Burger',
      category: 'burgers-fries',
      priceInr: 140,
      description: 'Double cheese melt on a toasted sesame brioche bun with crisp lettuce and house sauce.',
    },
    {
      id: 'bf-3',
      name: 'Cheesy Nachos Burger',
      category: 'burgers-fries',
      priceInr: 170,
      description: 'Crunchy tortilla chips layered with warm cheese sauce and spiced veggie patty.',
      highlight: true,
    },
    {
      id: 'bf-4',
      name: 'Classic & Peri Peri Salted Fries',
      category: 'burgers-fries',
      priceInr: 130,
      description: 'Golden crisp house fries tossed to order in sea salt or house peri-peri dust.',
    },
    {
      id: 'bf-5',
      name: 'F&F Loaded Cheese Fries',
      category: 'burgers-fries',
      priceInr: 160,
      description: 'Generous cone of crisp fries finished with warm cheddar drizzle and jalapeños.',
      highlight: true,
    },
    // Pizzas & Wraps
    {
      id: 'pw-1',
      name: 'Mexican Fiesta Pizza (9")',
      category: 'pizzas-wraps',
      priceInr: 320,
      description: 'Roasted bell peppers, sliced jalapeños, sweet corn, and bubbling mozzarella.',
      highlight: true,
    },
    {
      id: 'pw-2',
      name: 'Tandoori Veggie Thin Crust',
      category: 'pizzas-wraps',
      priceInr: 280,
      description: 'Charred onions, smoky tandoori paneer, capsicum, and oregano-kissed crust.',
    },
    {
      id: 'pw-3',
      name: 'Veg Farm Fresh Pizza',
      category: 'pizzas-wraps',
      priceInr: 340,
      description: 'Garden vegetables over slow-simmered tomato basil sauce and stretched mozzarella.',
    },
    {
      id: 'pw-4',
      name: 'Mexican Chipotle Wrap',
      category: 'pizzas-wraps',
      priceInr: 160,
      description: 'Warm grilled tortilla packed with crispy veggie strips, salsa, and liquid cheese.',
      highlight: true,
    },
    // Shakes & Cold Coffee
    {
      id: 'sc-1',
      name: 'F&F Biscoff Shake',
      category: 'shakes-coffee',
      priceInr: 200,
      description: 'Caramelized Lotus Biscoff blended into thick vanilla cream with biscuit crumble.',
      highlight: true,
    },
    {
      id: 'sc-2',
      name: 'Ferrero Rocher Shake',
      category: 'shakes-coffee',
      priceInr: 200,
      description: 'Roasted hazelnut chocolate shake crowned with whipped cream and cocoa dust.',
      highlight: true,
    },
    {
      id: 'sc-3',
      name: 'Tiramisu Brownie Shake',
      category: 'shakes-coffee',
      priceInr: 200,
      description: 'Espresso-kissed cream shake swirled with warm fudge brownie chunks.',
    },
    {
      id: 'sc-4',
      name: 'Strawberry Oreo Shake',
      category: 'shakes-coffee',
      priceInr: 170,
      description: 'Crushed dark cocoa biscuits and chilled strawberry cream.',
    },
    {
      id: 'sc-5',
      name: 'Brownie Cadbury Shake',
      category: 'shakes-coffee',
      priceInr: 170,
      description: 'Velvety dairy chocolate spun thick with house brownie crumble.',
    },
    {
      id: 'sc-6',
      name: 'Cold Brew Tonic',
      category: 'shakes-coffee',
      priceInr: 150,
      sizeNote: '350 ml',
      description: 'Crisp slow-steeped espresso poured over chilled tonic and citrus peel.',
    },
    {
      id: 'sc-7',
      name: 'Hazelnut & Caramel Cold Coffee',
      category: 'shakes-coffee',
      priceInr: 170,
      sizeNote: '350 ml',
      description: 'Silky iced espresso layered with roasted hazelnut or salted caramel.',
      highlight: true,
    },
    {
      id: 'sc-8',
      name: 'Mocha Brownie Cold Coffee',
      category: 'shakes-coffee',
      priceInr: 200,
      sizeNote: '350 ml',
      description: 'Signature chilled mocha topped with rich chocolate brownie crumble.',
    },
    {
      id: 'sc-9',
      name: 'Signature Nutella & Biscoff Hot Chocolate',
      category: 'shakes-coffee',
      priceInr: 150,
      sizeNote: '350 ml',
      description: 'Steamed dark cocoa melted with creamy Nutella or Biscoff spread.',
    },
    {
      id: 'sc-10',
      name: 'Hot Cappuccino & Mocha',
      category: 'shakes-coffee',
      priceInr: 120,
      description: 'Freshly pulled espresso micro-foamed to order (Cappuccino ₹120 / Mocha ₹150).',
    },
    // Desserts & Cheesecake
    {
      id: 'ds-1',
      name: 'Ferrero Rocher Cheesecake',
      category: 'desserts',
      priceInr: 300,
      description: 'Velvety hazelnut chocolate cheesecake finished with crushed roasted nuts.',
      highlight: true,
    },
    {
      id: 'ds-2',
      name: 'Nutella Oreo Cheesecake',
      category: 'desserts',
      priceInr: 250,
      description: 'Oreo cookie crust topped with cream cheese and warm Nutella drizzle.',
      highlight: true,
    },
    {
      id: 'ds-3',
      name: 'Biscoff Cheesecake',
      category: 'desserts',
      priceInr: 250,
      description: 'Spiced Lotus Biscoff glaze over chilled whipped cream cheese.',
    },
    {
      id: 'ds-4',
      name: 'Blueberry Cheesecake',
      category: 'desserts',
      priceInr: 250,
      description: 'Bright wild blueberry compote over classic baked-style crust.',
    },
    {
      id: 'ds-5',
      name: 'Nutella & Biscoff Croissants',
      category: 'desserts',
      priceInr: 200,
      description: 'Flaky golden butter croissant filled to order with warm Nutella or Biscoff.',
    },
    {
      id: 'ds-6',
      name: 'Belgian Fudge Cake & 50:50 Brownie',
      category: 'desserts',
      priceInr: 150,
      description: 'House-baked dense chocolate fudge cake (₹150) or classic 50:50 brownie (₹130).',
    },
    // Mocktails, Iced Tea & Summer Coolers
    {
      id: 'mk-1',
      name: 'Spice Guava & Green Apple Mojito',
      category: 'mocktails',
      priceInr: 130,
      description: 'Crushed mint, fresh lime, fizz, and tangy orchard guava or crisp green apple.',
      highlight: true,
    },
    {
      id: 'mk-2',
      name: 'Kiwi Elder Flower & Mix Berry Mojito',
      category: 'mocktails',
      priceInr: 150,
      description: 'Botanical elderflower or muddled berry refresher served ice-cold.',
    },
    {
      id: 'mk-3',
      name: 'Blue Moon Mocktail & Red Wine Sangria (Zero-Proof)',
      category: 'mocktails',
      priceInr: 130,
      description: 'Citrus blue curacao cooler (₹130) or spiced zero-proof fruit sangria (₹120).',
    },
    {
      id: 'mk-4',
      name: 'Lemon Ginger & Peach Iced Tea',
      category: 'mocktails',
      priceInr: 150,
      sizeNote: '350 ml',
      description: 'Slow-brewed chilled black tea infused with zesty ginger, lemon, or ripe peach.',
      highlight: true,
    },
    {
      id: 'mk-5',
      name: 'Berry Blast & Lychee Summer Coolers',
      category: 'mocktails',
      priceInr: 120,
      description: 'Light, sparkling fruit coolers poured over crushed ice.',
    },
  ];

  var GALLERY_PHOTOS = [
    {
      src: './images/facade-hero.jpg',
      alt: 'Friends & Fries Cafe evening facade and patio tables at Ganesh Park, Ankleshwar',
      caption: 'Shop A-3/A-4, Ganesh Park — Evening glow along the patio',
    },
    {
      src: './images/interior-arches.jpg',
      alt: 'Arched doorways and warm globe pendant lights inside Friends & Fries Cafe',
      caption: 'Warm globe chandeliers & F&F arched lounge',
    },
    {
      src: './images/interior-dining.jpg',
      alt: 'Wooden tables and pendant lighting inside the main cafe seating area',
      caption: 'Uncrowded tables built for long talks & late bites',
    },
    {
      src: './images/patio-seating.jpg',
      alt: 'Grid-framed glass doors and shaded outdoor bistro seating at Friends & Fries',
      caption: 'Shaded verandah tables across from Reliance Trendz',
    },
    {
      src: './images/cappuccino-palm.jpg',
      alt: 'Hot cappuccino cup beside palm leaf shadow and F&F table menu',
      caption: 'Afternoon cappuccino & quiet afternoon sun',
    },
    {
      src: './images/table-spread-trio.jpg',
      alt: 'Biscoff cheesecake, green apple mojito, and thin-crust pizza served together',
      caption: 'Pizza, mojito & Biscoff slice — the table trio',
    },
    {
      src: './images/interior-lounge.jpg',
      alt: 'Plush armchair lounge corner and wood tables for group hangouts',
      caption: 'Plush wingback chairs for unhurried catch-ups',
    },
    {
      src: './images/burgers-fries-tray.jpg',
      alt: 'Two sesame burgers, signature F&F cone fries, and iced colas on serving tray',
      caption: 'Straight from the pass — burgers & F&F cone fries',
    },
  ];

  function filterMenuItems(items, category, searchQuery) {
    var normalizedQuery = (searchQuery || '').trim().toLowerCase();
    return items.filter(function (item) {
      var matchesCategory = category === 'all' || item.category === category;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      return (
        item.name.toLowerCase().indexOf(normalizedQuery) !== -1 ||
        item.description.toLowerCase().indexOf(normalizedQuery) !== -1
      );
    });
  }

  function formatInrPrice(amount) {
    return '₹' + String(amount);
  }

  function getCafeOpenStatus(istHour, istMinute) {
    var totalMinutes = istHour * 60 + istMinute;
    var openMinutes = 12 * 60;
    var closeMinutes = 23 * 60 + 30;

    if (totalMinutes >= openMinutes && totalMinutes <= closeMinutes) {
      var minsLeft = closeMinutes - totalMinutes;
      if (minsLeft <= 45) {
        return {
          isOpen: true,
          label: 'Open Now · Closing Soon',
          detail: 'Open until 11:30 PM IST',
        };
      }
      return {
        isOpen: true,
        label: 'Open Now',
        detail: '12:00 PM – 11:30 PM IST',
      };
    }

    return {
      isOpen: false,
      label: 'Closed · Opens at 12:00 PM',
      detail: 'Daily 12:00 PM – 11:30 PM IST',
    };
  }

  function getCurrentIstHourMinute(now) {
    var d = now || new Date();
    var utcMinutes = d.getUTCHours() * 60 + d.getUTCMinutes();
    var istTotal = (utcMinutes + 330) % (24 * 60);
    return {
      hour: Math.floor(istTotal / 60),
      minute: istTotal % 60,
    };
  }

  function validateInquiryForm(data) {
    var errors = {};
    var name = (data.name || '').trim();
    var cleanContact = (data.contact || '').trim();
    var guestsStr = String(data.guests || '').trim();
    var guestsNum = Number(guestsStr);
    var message = (data.message || '').trim();

    if (!name || name.length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }

    var looksLikePhone = /^[+\d][\d\s-]{7,15}$/.test(cleanContact);
    var looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact);
    if (!cleanContact || (!looksLikePhone && !looksLikeEmail)) {
      errors.contact = 'Enter a valid 10-digit phone number or email address.';
    }

    if (!guestsStr || isNaN(guestsNum) || guestsNum < 1 || guestsNum > 40) {
      errors.guests = 'Enter a party size between 1 and 40 guests.';
    }

    if (!message || message.length < 6) {
      errors.message = 'Add a short note (preferred time, table, or occasion).';
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors: errors,
    };
  }

  var helperExports = {
    MENU_ITEMS: MENU_ITEMS,
    PLAYLIST_MOODS: PLAYLIST_MOODS,
    GALLERY_PHOTOS: GALLERY_PHOTOS,
    filterMenuItems: filterMenuItems,
    formatInrPrice: formatInrPrice,
    getCafeOpenStatus: getCafeOpenStatus,
    getCurrentIstHourMinute: getCurrentIstHourMinute,
    validateInquiryForm: validateInquiryForm,
  };

  root.FriendsAndFriesHelpers = helperExports;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = helperExports;
  }

  if (typeof document === 'undefined') {
    return;
  }

  function prefersReducedMotion() {
    return (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function initSite() {
    // 1. Live IST Open/Closed Hours
    var istNow = getCurrentIstHourMinute();
    var openStatus = getCafeOpenStatus(istNow.hour, istNow.minute);
    var heroDesktopStatus = document.getElementById('hero-open-status-desktop');
    var heroMobileStatus = document.getElementById('hero-open-status-mobile');
    var visitOpenLabel = document.getElementById('visit-open-label');
    var visitOpenDetail = document.getElementById('visit-open-detail');

    if (heroDesktopStatus) {
      heroDesktopStatus.textContent = openStatus.label + ' · 12:00 PM – 11:30 PM';
    }
    if (heroMobileStatus) {
      heroMobileStatus.textContent = 'Ganesh Park · Ankleshwar · ' + openStatus.label;
    }
    if (visitOpenLabel) {
      visitOpenLabel.textContent = openStatus.label;
    }
    if (visitOpenDetail) {
      visitOpenDetail.textContent = openStatus.detail;
    }

    // 2. Scroll Reveal & Hero Parallax
    var revealNodes = document.querySelectorAll('.reveal-block');
    if (!prefersReducedMotion() && typeof IntersectionObserver !== 'undefined') {
      document.documentElement.classList.add('reveal-ready');
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
      );
      revealNodes.forEach(function (node) {
        observer.observe(node);
      });
    } else {
      revealNodes.forEach(function (node) {
        node.classList.add('is-visible');
      });
    }

    var siteHeader = document.getElementById('site-header');
    var navDrawer = document.getElementById('editorial-nav-drawer');
    var drawerBtn = document.getElementById('menu-drawer-btn');
    var drawerOpen = false;

    function syncHeaderStyle() {
      if (!siteHeader) return;
      var active = window.scrollY > 36 || drawerOpen;
      if (active) {
        siteHeader.classList.remove('bg-[#FAF7F1]/60', 'backdrop-blur-sm', 'border-[#72402D]/20');
        siteHeader.classList.add(
          'bg-[#FAF7F1]/95',
          'backdrop-blur-md',
          'border-[#72402D]/25',
          'shadow-[0_6px_28px_rgba(114,64,45,0.06)]'
        );
      } else {
        siteHeader.classList.remove(
          'bg-[#FAF7F1]/95',
          'backdrop-blur-md',
          'border-[#72402D]/25',
          'shadow-[0_6px_28px_rgba(114,64,45,0.06)]'
        );
        siteHeader.classList.add('bg-[#FAF7F1]/60', 'backdrop-blur-sm', 'border-[#72402D]/20');
      }
    }

    window.addEventListener('scroll', syncHeaderStyle, { passive: true });
    syncHeaderStyle();

    var heroBg = document.getElementById('hero-bg-parallax');
    var heroArches = document.getElementById('hero-arches-parallax');
    if (!prefersReducedMotion() && (heroBg || heroArches)) {
      var parallaxRaf = 0;
      window.addEventListener(
        'scroll',
        function () {
          if (parallaxRaf) return;
          parallaxRaf = window.requestAnimationFrame(function () {
            var y = Math.min(window.scrollY, 700);
            if (heroBg) {
              heroBg.style.transform = 'translate3d(0, ' + Math.round(y * 0.08) + 'px, 0)';
            }
            if (heroArches) {
              heroArches.style.transform = 'translate3d(0, ' + -Math.round(y * 0.04) + 'px, 0)';
            }
            parallaxRaf = 0;
          });
        },
        { passive: true }
      );
    }

    // 3. Navigation Drawer
    function setDrawerOpen(nextOpen) {
      drawerOpen = nextOpen;
      if (navDrawer) {
        navDrawer.hidden = !drawerOpen;
      }
      if (drawerBtn) {
        drawerBtn.setAttribute('aria-expanded', drawerOpen ? 'true' : 'false');
        drawerBtn.textContent = drawerOpen ? 'Close' : 'Menu';
      }
      syncHeaderStyle();
    }

    if (drawerBtn) {
      drawerBtn.addEventListener('click', function () {
        setDrawerOpen(!drawerOpen);
      });
    }

    document.querySelectorAll('[data-scroll-target]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-scroll-target');
        setDrawerOpen(false);
        var el = targetId ? document.getElementById(targetId) : null;
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    var scrollDownBtn = document.getElementById('scroll-down-btn');
    if (scrollDownBtn) {
      scrollDownBtn.addEventListener('click', function () {
        var reviews = document.getElementById('reviews');
        if (reviews) {
          reviews.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    // 4. Ambient Cafe Chord Generator (Web Audio API)
    var ambientBtn = document.getElementById('ambient-sound-btn');
    var ambientIconOff = document.getElementById('ambient-icon-off');
    var ambientIconOn = document.getElementById('ambient-icon-on');
    var ambientPlaying = false;
    var audioCtx = null;
    var activeNodes = null;

    function syncAmbientIcons() {
      if (ambientIconOff && ambientIconOn) {
        ambientIconOff.classList.toggle('hidden', ambientPlaying);
        ambientIconOn.classList.toggle('hidden', !ambientPlaying);
      }
      if (ambientBtn) {
        ambientBtn.setAttribute(
          'aria-label',
          ambientPlaying ? 'Mute ambient cafe chord' : 'Play warm ambient cafe chord'
        );
        ambientBtn.setAttribute(
          'title',
          ambientPlaying ? 'Mute ambient sound' : 'Play calm ambient cafe tone'
        );
      }
    }

    if (ambientBtn) {
      ambientBtn.addEventListener('click', function () {
        if (ambientPlaying) {
          if (activeNodes && audioCtx) {
            try {
              activeNodes.gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.4);
              var stopOscs = activeNodes.oscs;
              setTimeout(function () {
                stopOscs.forEach(function (o) {
                  try {
                    o.stop();
                  } catch (e) {
                    // ignore
                  }
                });
              }, 420);
            } catch (e) {
              // ignore
            }
          }
          activeNodes = null;
          ambientPlaying = false;
          syncAmbientIcons();
          return;
        }

        try {
          var AudioCtor = window.AudioContext || window.webkitAudioContext;
          audioCtx = audioCtx || new AudioCtor();
          if (audioCtx.state === 'suspended') {
            audioCtx.resume().catch(function () {});
          }
          var masterGain = audioCtx.createGain();
          masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
          masterGain.gain.exponentialRampToValueAtTime(0.025, audioCtx.currentTime + 1.2);

          var filter = audioCtx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(520, audioCtx.currentTime);

          filter.connect(masterGain);
          masterGain.connect(audioCtx.destination);

          var freqs = [174.61, 220.0, 261.63, 329.63, 392.0];
          var oscs = freqs.map(function (f, idx) {
            var osc = audioCtx.createOscillator();
            osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(f, audioCtx.currentTime);
            osc.connect(filter);
            osc.start();
            return osc;
          });
          activeNodes = { oscs: oscs, gain: masterGain };
          ambientPlaying = true;
          syncAmbientIcons();
        } catch (e) {
          ambientPlaying = false;
          syncAmbientIcons();
        }
      });
    }

    // 5. Playlist Mood Switcher
    var moodBtns = document.querySelectorAll('.mood-btn');
    var vibeTempo = document.getElementById('vibe-tempo');
    var vibeTitle = document.getElementById('vibe-title');
    var vibeDesc = document.getElementById('vibe-description');
    var vibeTracks = document.getElementById('vibe-tracks');
    var vibePairing = document.getElementById('vibe-pairing');

    function setMood(moodId) {
      var chosen = PLAYLIST_MOODS[0];
      for (var i = 0; i < PLAYLIST_MOODS.length; i++) {
        if (PLAYLIST_MOODS[i].id === moodId) {
          chosen = PLAYLIST_MOODS[i];
          break;
        }
      }

      moodBtns.forEach(function (btn) {
        var isActive = btn.getAttribute('data-mood-id') === chosen.id;
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        if (isActive) {
          btn.classList.remove(
            'bg-transparent',
            'border-[#72402D]/30',
            'text-[#72402D]',
            'hover:border-[#0F3263]',
            'hover:text-[#0F3263]'
          );
          btn.classList.add('bg-[#0F3263]', 'border-[#0F3263]', 'text-[#FAF7F1]');
        } else {
          btn.classList.remove('bg-[#0F3263]', 'border-[#0F3263]', 'text-[#FAF7F1]');
          btn.classList.add(
            'bg-transparent',
            'border-[#72402D]/30',
            'text-[#72402D]',
            'hover:border-[#0F3263]',
            'hover:text-[#0F3263]'
          );
        }
      });

      if (vibeTempo) vibeTempo.textContent = chosen.tempo;
      if (vibeTitle) vibeTitle.textContent = chosen.title;
      if (vibeDesc) vibeDesc.textContent = chosen.description;
      if (vibePairing) vibePairing.textContent = chosen.pairing;

      if (vibeTracks) {
        vibeTracks.innerHTML = '';
        chosen.tracks.forEach(function (track, idx) {
          var li = document.createElement('li');
          li.className = 'py-2.5 flex items-center justify-between gap-4 font-sans-ui text-sm text-[#72402D]';

          var spanLeft = document.createElement('span');
          spanLeft.textContent = '0' + (idx + 1) + '. ' + track;

          var spanRight = document.createElement('span');
          spanRight.className = 'text-xs text-[#74685A] uppercase tracking-[0.14em] shrink-0';
          spanRight.textContent = 'House Spin';

          li.appendChild(spanLeft);
          li.appendChild(spanRight);
          vibeTracks.appendChild(li);
        });
      }
    }

    moodBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-mood-id');
        if (id) setMood(id);
      });
    });

    // 6. Menu Showcase Cards, Category Tabs & Search
    var selectedCategory = 'all';
    var searchQuery = '';
    var menuTabBtns = document.querySelectorAll('.menu-tab-btn');
    var menuSearchInput = document.getElementById('menu-search');
    var menuItemsGrid = document.getElementById('menu-items-grid');
    var menuEmptyState = document.getElementById('menu-empty-state');
    var menuEmptyMessage = document.getElementById('menu-empty-message');
    var resetMenuBtn = document.getElementById('reset-menu-filter-btn');

    function renderMenuBoard() {
      menuTabBtns.forEach(function (btn) {
        var isSelected = btn.getAttribute('data-menu-tab') === selectedCategory;
        btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        if (isSelected) {
          btn.classList.remove('bg-[#FFFFFF]', 'border-[#72402D]/25', 'text-[#72402D]', 'hover:border-[#0F3263]');
          btn.classList.add('bg-[#0F3263]', 'border-[#0F3263]', 'text-[#FAF7F1]');
        } else {
          btn.classList.remove('bg-[#0F3263]', 'border-[#0F3263]', 'text-[#FAF7F1]');
          btn.classList.add('bg-[#FFFFFF]', 'border-[#72402D]/25', 'text-[#72402D]', 'hover:border-[#0F3263]');
        }
      });

      var filtered = filterMenuItems(MENU_ITEMS, selectedCategory, searchQuery);

      if (!menuItemsGrid || !menuEmptyState) return;

      if (filtered.length === 0) {
        menuItemsGrid.innerHTML = '';
        menuItemsGrid.classList.add('hidden');
        menuEmptyState.classList.remove('hidden');
        if (menuEmptyMessage) {
          menuEmptyMessage.textContent = 'No items matched “' + searchQuery + '”.';
        }
        return;
      }

      menuEmptyState.classList.add('hidden');
      menuItemsGrid.classList.remove('hidden');
      menuItemsGrid.innerHTML = '';

      filtered.forEach(function (item) {
        var row = document.createElement('div');
        row.className = 'py-5 flex items-start justify-between gap-4 border-b border-[#72402D]/15';

        var left = document.createElement('div');
        left.className = 'space-y-1';

        var titleWrap = document.createElement('div');
        titleWrap.className = 'flex flex-wrap items-baseline gap-2';

        var h4 = document.createElement('h4');
        h4.className = 'font-editorial text-xl sm:text-2xl text-[#72402D] font-medium';
        h4.textContent = item.name;
        titleWrap.appendChild(h4);

        if (item.sizeNote) {
          var sizeSpan = document.createElement('span');
          sizeSpan.className = 'font-sans-ui text-xs text-[#74685A] uppercase tracking-[0.12em]';
          sizeSpan.textContent = '· ' + item.sizeNote;
          titleWrap.appendChild(sizeSpan);
        }

        if (item.highlight) {
          var favSpan = document.createElement('span');
          favSpan.className = 'font-sans-ui text-[11px] uppercase tracking-[0.14em] text-[#0F3263] font-medium';
          favSpan.textContent = '· House Favorite';
          titleWrap.appendChild(favSpan);
        }

        var desc = document.createElement('p');
        desc.className = 'font-sans-ui text-sm text-[#74685A] leading-relaxed';
        desc.textContent = item.description;

        left.appendChild(titleWrap);
        left.appendChild(desc);

        var price = document.createElement('span');
        price.className = 'font-sans-ui text-base font-semibold text-[#72402D] tabular-nums shrink-0 pt-1';
        price.textContent = formatInrPrice(item.priceInr);

        row.appendChild(left);
        row.appendChild(price);
        menuItemsGrid.appendChild(row);
      });
    }

    document.querySelectorAll('.menu-card-btn').forEach(function (cardBtn) {
      cardBtn.addEventListener('click', function () {
        var cat = cardBtn.getAttribute('data-card-category');
        if (cat) {
          selectedCategory = cat;
          renderMenuBoard();
        }
        var board = document.getElementById('menu-board');
        if (board) {
          board.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    menuTabBtns.forEach(function (tabBtn) {
      tabBtn.addEventListener('click', function () {
        var cat = tabBtn.getAttribute('data-menu-tab');
        if (cat) {
          selectedCategory = cat;
          renderMenuBoard();
        }
      });
    });

    if (menuSearchInput) {
      menuSearchInput.addEventListener('input', function () {
        searchQuery = menuSearchInput.value || '';
        renderMenuBoard();
      });
    }

    if (resetMenuBtn) {
      resetMenuBtn.addEventListener('click', function () {
        selectedCategory = 'all';
        searchQuery = '';
        if (menuSearchInput) menuSearchInput.value = '';
        renderMenuBoard();
      });
    }

    renderMenuBoard();

    // 7. Original Printed Menu Card Modal
    var menuModal = document.getElementById('menu-modal');
    var menuModalPanel = document.getElementById('menu-modal-panel');
    var openMenuModalBtn = document.getElementById('open-printed-menu-btn');
    var drawerOpenMenuBtn = document.getElementById('drawer-open-printed-menu');
    var closeMenuModalX = document.getElementById('close-menu-modal-x');
    var closeMenuModalBtn = document.getElementById('close-menu-modal-btn');

    function setMenuModalOpen(open) {
      if (menuModal) {
        menuModal.hidden = !open;
      }
    }

    if (openMenuModalBtn) {
      openMenuModalBtn.addEventListener('click', function () {
        setMenuModalOpen(true);
      });
    }

    if (drawerOpenMenuBtn) {
      drawerOpenMenuBtn.addEventListener('click', function () {
        setDrawerOpen(false);
        setMenuModalOpen(true);
      });
    }

    if (closeMenuModalX) {
      closeMenuModalX.addEventListener('click', function () {
        setMenuModalOpen(false);
      });
    }

    if (closeMenuModalBtn) {
      closeMenuModalBtn.addEventListener('click', function () {
        setMenuModalOpen(false);
      });
    }

    if (menuModal) {
      menuModal.addEventListener('click', function () {
        setMenuModalOpen(false);
      });
    }

    if (menuModalPanel) {
      menuModalPanel.addEventListener('click', function (e) {
        e.stopPropagation();
      });
    }

    // 8. Gallery Lightbox
    var lightbox = document.getElementById('gallery-lightbox');
    var lightboxPanel = document.getElementById('gallery-lightbox-panel');
    var lightboxCounter = document.getElementById('lightbox-counter');
    var lightboxImg = document.getElementById('lightbox-img');
    var lightboxCloseBtn = document.getElementById('lightbox-close-btn');
    var lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
    var lightboxNextBtn = document.getElementById('lightbox-next-btn');
    var lightboxIdx = null;

    function renderLightbox() {
      if (!lightbox) return;
      if (lightboxIdx === null) {
        lightbox.hidden = true;
        return;
      }
      var photo = GALLERY_PHOTOS[lightboxIdx];
      lightbox.hidden = false;
      lightbox.setAttribute('aria-label', photo.caption);
      if (lightboxCounter) {
        lightboxCounter.textContent =
          (lightboxIdx + 1) + ' / ' + GALLERY_PHOTOS.length + ' · ' + photo.caption;
      }
      if (lightboxImg) {
        lightboxImg.src = photo.src;
        lightboxImg.alt = photo.alt;
      }
    }

    document.querySelectorAll('.gallery-tile-btn').forEach(function (tileBtn) {
      tileBtn.addEventListener('click', function () {
        var idxStr = tileBtn.getAttribute('data-gallery-index');
        var idx = idxStr ? parseInt(idxStr, 10) : 0;
        if (!isNaN(idx) && idx >= 0 && idx < GALLERY_PHOTOS.length) {
          lightboxIdx = idx;
          renderLightbox();
        }
      });
    });

    if (lightboxCloseBtn) {
      lightboxCloseBtn.addEventListener('click', function () {
        lightboxIdx = null;
        renderLightbox();
      });
    }

    if (lightboxPrevBtn) {
      lightboxPrevBtn.addEventListener('click', function () {
        if (lightboxIdx === null) return;
        lightboxIdx = (lightboxIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
        renderLightbox();
      });
    }

    if (lightboxNextBtn) {
      lightboxNextBtn.addEventListener('click', function () {
        if (lightboxIdx === null) return;
        lightboxIdx = (lightboxIdx + 1) % GALLERY_PHOTOS.length;
        renderLightbox();
      });
    }

    if (lightbox) {
      lightbox.addEventListener('click', function () {
        lightboxIdx = null;
        renderLightbox();
      });
    }

    if (lightboxPanel) {
      lightboxPanel.addEventListener('click', function (e) {
        e.stopPropagation();
      });
    }

    // Shared Keyboard Navigation (Escape / Arrows)
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (drawerOpen) setDrawerOpen(false);
        if (menuModal && !menuModal.hidden) setMenuModalOpen(false);
        if (lightboxIdx !== null) {
          lightboxIdx = null;
          renderLightbox();
        }
      } else if (lightboxIdx !== null && e.key === 'ArrowRight') {
        lightboxIdx = (lightboxIdx + 1) % GALLERY_PHOTOS.length;
        renderLightbox();
      } else if (lightboxIdx !== null && e.key === 'ArrowLeft') {
        lightboxIdx = (lightboxIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
        renderLightbox();
      }
    });

    // 9. Copy Address Button
    var copyBtn = document.getElementById('copy-address-btn');
    var copyIcon = document.getElementById('copy-address-icon');
    var copiedIcon = document.getElementById('copied-address-icon');
    var copyLabel = document.getElementById('copy-address-label');
    var copyTimer = null;

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        function showCopied() {
          if (copyIcon) copyIcon.classList.add('hidden');
          if (copiedIcon) copiedIcon.classList.remove('hidden');
          if (copyLabel) copyLabel.textContent = 'Address Copied';
          if (copyTimer) clearTimeout(copyTimer);
          copyTimer = setTimeout(function () {
            if (copyIcon) copyIcon.classList.remove('hidden');
            if (copiedIcon) copiedIcon.classList.add('hidden');
            if (copyLabel) copyLabel.textContent = 'Copy Address';
          }, 2400);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(CAFE_ADDRESS_FULL).then(showCopied).catch(showCopied);
        } else {
          showCopied();
        }
      });
    }

    // 10. Table Inquiry Form Validation & Submission
    var inquiryForm = document.getElementById('inquiry-form');
    var inquirySuccess = document.getElementById('inquiry-success');
    var inqName = document.getElementById('inq-name');
    var inqContact = document.getElementById('inq-contact');
    var inqGuests = document.getElementById('inq-guests');
    var inqOccasion = document.getElementById('inq-occasion');
    var inqMessage = document.getElementById('inq-message');

    var errName = document.getElementById('err-name');
    var errContact = document.getElementById('err-contact');
    var errGuests = document.getElementById('err-guests');
    var errMessage = document.getElementById('err-message');

    var successHeading = document.getElementById('success-heading');
    var successSummary = document.getElementById('success-summary');
    var successContact = document.getElementById('success-contact');
    var successNote = document.getElementById('success-note');
    var resetInquiryBtn = document.getElementById('reset-inquiry-btn');

    function setFieldError(el, msg) {
      if (!el) return;
      if (msg) {
        el.textContent = msg;
        el.classList.remove('hidden');
      } else {
        el.textContent = '';
        el.classList.add('hidden');
      }
    }

    if (inquiryForm) {
      inquiryForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var data = {
          name: inqName ? inqName.value : '',
          contact: inqContact ? inqContact.value : '',
          guests: inqGuests ? inqGuests.value : '',
          occasion: inqOccasion ? inqOccasion.value : 'Evening Hangout',
          message: inqMessage ? inqMessage.value : '',
        };

        var result = validateInquiryForm(data);
        setFieldError(errName, result.errors.name);
        setFieldError(errContact, result.errors.contact);
        setFieldError(errGuests, result.errors.guests);
        setFieldError(errMessage, result.errors.message);

        if (!result.valid) {
          return;
        }

        if (successHeading) {
          successHeading.textContent = 'Thank you, ' + data.name.trim() + '.';
        }
        if (successSummary) {
          successSummary.innerHTML = '';
          successSummary.appendChild(document.createTextNode('Your hangout note for '));
          var strong = document.createElement('strong');
          strong.className = 'text-[#72402D]';
          strong.textContent = data.guests.trim() + ' guests';
          successSummary.appendChild(strong);
          successSummary.appendChild(
            document.createTextNode(
              ' (' +
                data.occasion +
                ') is ready. For instant same-day table confirmation, tap below to call or message us on Instagram.'
            )
          );
        }
        if (successContact) {
          successContact.textContent = 'Contact: ' + data.contact.trim();
        }
        if (successNote) {
          successNote.textContent = 'Note: ' + data.message.trim();
        }

        inquiryForm.classList.add('hidden');
        if (inquirySuccess) {
          inquirySuccess.classList.remove('hidden');
        }
      });
    }

    if (resetInquiryBtn) {
      resetInquiryBtn.addEventListener('click', function () {
        if (inqName) inqName.value = '';
        if (inqContact) inqContact.value = '';
        if (inqGuests) inqGuests.value = '4';
        if (inqOccasion) inqOccasion.value = 'Evening Hangout';
        if (inqMessage) inqMessage.value = '';
        setFieldError(errName, '');
        setFieldError(errContact, '');
        setFieldError(errGuests, '');
        setFieldError(errMessage, '');
        if (inquirySuccess) inquirySuccess.classList.add('hidden');
        if (inquiryForm) inquiryForm.classList.remove('hidden');
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSite);
  } else {
    initSite();
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
