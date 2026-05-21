/**
 * WP360 Product Spin Viewer
 *
 * Turns a set of product images into an interactive 360° spin viewer.
 * Supports multiple instances per page, auto-rotation, drag/touch to spin,
 * and play/pause controls.
 *
 * Usage: <div class="wp360-viewer" data-wp360-images='["url1","url2",...]'
 *             data-wp360-speed="100" data-wp360-autoplay="true"></div>
 *
 * @since 3.2.0
 */
(function () {
  'use strict';

  var DEFAULTS = {
    speed: 100,       // ms between frames
    autoplay: true,   // auto-rotate on load
    reverse: false    // rotation direction
  };

  function WP360(container) {
    this.el = container;
    this.images = [];
    this.frames = [];
    this.currentFrame = 0;
    this.totalFrames = 0;
    this.playing = false;
    this.timer = null;
    this.loaded = 0;
    this.dragging = false;
    this.dragStartX = 0;
    this.dragStartFrame = 0;
    this.speed = DEFAULTS.speed;
    this.autoplay = DEFAULTS.autoplay;
    this.reverse = DEFAULTS.reverse;

    this.init();
  }

  WP360.prototype.init = function () {
    // Parse config from data attributes
    try {
      this.images = JSON.parse(this.el.getAttribute('data-wp360-images') || '[]');
    } catch (e) {
      console.warn('WP360: Invalid image data', e);
      return;
    }

    this.totalFrames = this.images.length;
    if (this.totalFrames < 2) return;

    var speedAttr = this.el.getAttribute('data-wp360-speed');
    if (speedAttr) this.speed = parseInt(speedAttr, 10) || DEFAULTS.speed;

    var autoplayAttr = this.el.getAttribute('data-wp360-autoplay');
    if (autoplayAttr !== null) this.autoplay = autoplayAttr !== 'false';

    var reverseAttr = this.el.getAttribute('data-wp360-reverse');
    if (reverseAttr !== null) this.reverse = reverseAttr === 'true';

    this.buildDOM();
    this.preloadImages();
    this.bindEvents();
  };

  WP360.prototype.buildDOM = function () {
    this.el.classList.add('wp360-container');
    this.el.setAttribute('role', 'img');
    this.el.setAttribute('aria-label', '360° product view — drag to rotate');

    // Canvas area where frames display
    this.canvas = document.createElement('div');
    this.canvas.className = 'wp360-canvas';
    this.el.appendChild(this.canvas);

    // Loading indicator
    this.loader = document.createElement('div');
    this.loader.className = 'wp360-loader';
    this.loader.textContent = '0%';
    this.canvas.appendChild(this.loader);

    // Controls bar
    this.controls = document.createElement('div');
    this.controls.className = 'wp360-controls';

    // Play/Pause button
    this.btnPlay = document.createElement('button');
    this.btnPlay.className = 'wp360-btn wp360-btn-play';
    this.btnPlay.setAttribute('aria-label', 'Play / Pause rotation');
    this.btnPlay.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18"><path class="wp360-icon-pause" d="M6 4h4v16H6zM14 4h4v16h-4z"/><path class="wp360-icon-play" d="M8 5v14l11-7z" style="display:none"/></svg>';
    this.controls.appendChild(this.btnPlay);

    // Drag hint
    this.hint = document.createElement('span');
    this.hint.className = 'wp360-hint';
    this.hint.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg> drag to rotate';
    this.controls.appendChild(this.hint);

    // Frame counter
    this.counter = document.createElement('span');
    this.counter.className = 'wp360-counter';
    this.controls.appendChild(this.counter);

    this.el.appendChild(this.controls);
    this.updateCounter();
  };

  WP360.prototype.preloadImages = function () {
    var self = this;
    this.frames = [];

    for (var i = 0; i < this.totalFrames; i++) {
      (function (index) {
        var img = new Image();
        img.onload = function () {
          self.loaded++;
          self.loader.textContent = Math.round((self.loaded / self.totalFrames) * 100) + '%';
          if (self.loaded === self.totalFrames) {
            self.onAllLoaded();
          }
        };
        img.onerror = function () {
          self.loaded++;
          if (self.loaded === self.totalFrames) {
            self.onAllLoaded();
          }
        };
        img.className = 'wp360-frame';
        img.draggable = false;
        img.alt = '360° view frame ' + (index + 1);
        if (index !== 0) img.style.display = 'none';
        self.canvas.appendChild(img);
        self.frames.push(img);
        img.src = self.images[index];
      })(i);
    }
  };

  WP360.prototype.onAllLoaded = function () {
    this.loader.style.display = 'none';
    // Set canvas aspect ratio based on first image's natural dimensions
    var firstFrame = this.frames[0];
    if (firstFrame && firstFrame.naturalWidth && firstFrame.naturalHeight) {
      this.canvas.style.aspectRatio = firstFrame.naturalWidth + ' / ' + firstFrame.naturalHeight;
    }
    this.el.classList.add('wp360-ready');
    if (this.autoplay) this.play();
  };

  WP360.prototype.showFrame = function (index) {
    if (index < 0) index = this.totalFrames + (index % this.totalFrames);
    index = index % this.totalFrames;

    this.frames[this.currentFrame].style.display = 'none';
    this.frames[index].style.display = '';
    this.currentFrame = index;
    this.updateCounter();
  };

  WP360.prototype.nextFrame = function () {
    var dir = this.reverse ? -1 : 1;
    this.showFrame(this.currentFrame + dir);
  };

  WP360.prototype.play = function () {
    if (this.playing) return;
    this.playing = true;
    this.updatePlayButton();
    var self = this;
    this.timer = setInterval(function () {
      self.nextFrame();
    }, this.speed);
  };

  WP360.prototype.pause = function () {
    this.playing = false;
    this.updatePlayButton();
    clearInterval(this.timer);
    this.timer = null;
  };

  WP360.prototype.toggle = function () {
    if (this.playing) this.pause();
    else this.play();
  };

  WP360.prototype.updatePlayButton = function () {
    var pauseIcon = this.btnPlay.querySelector('.wp360-icon-pause');
    var playIcon = this.btnPlay.querySelector('.wp360-icon-play');
    if (this.playing) {
      pauseIcon.style.display = '';
      playIcon.style.display = 'none';
    } else {
      pauseIcon.style.display = 'none';
      playIcon.style.display = '';
    }
  };

  WP360.prototype.updateCounter = function () {
    this.counter.textContent = (this.currentFrame + 1) + ' / ' + this.totalFrames;
  };

  WP360.prototype.bindEvents = function () {
    var self = this;

    // Play/Pause button
    this.btnPlay.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      self.toggle();
    });

    // Mouse drag
    this.canvas.addEventListener('mousedown', function (e) {
      e.preventDefault();
      self.onDragStart(e.clientX);
    });
    document.addEventListener('mousemove', function (e) {
      if (self.dragging) {
        e.preventDefault();
        self.onDragMove(e.clientX);
      }
    });
    document.addEventListener('mouseup', function () {
      if (self.dragging) self.onDragEnd();
    });

    // Touch drag
    this.canvas.addEventListener('touchstart', function (e) {
      if (e.touches.length === 1) {
        self.onDragStart(e.touches[0].clientX);
      }
    }, { passive: true });
    this.canvas.addEventListener('touchmove', function (e) {
      if (self.dragging && e.touches.length === 1) {
        e.preventDefault();
        self.onDragMove(e.touches[0].clientX);
      }
    }, { passive: false });
    this.canvas.addEventListener('touchend', function () {
      if (self.dragging) self.onDragEnd();
    });
  };

  WP360.prototype.onDragStart = function (x) {
    this.dragging = true;
    this.wasPlaying = this.playing;
    this.pause();
    this.dragStartX = x;
    this.dragStartFrame = this.currentFrame;
    this.el.classList.add('wp360-dragging');
  };

  WP360.prototype.onDragMove = function (x) {
    var containerWidth = this.canvas.offsetWidth;
    var dx = x - this.dragStartX;
    // Sensitivity: full container width = full rotation
    var frameDelta = Math.round((dx / containerWidth) * this.totalFrames);
    var newFrame = this.dragStartFrame + frameDelta;
    this.showFrame(newFrame);
  };

  WP360.prototype.onDragEnd = function () {
    this.dragging = false;
    this.el.classList.remove('wp360-dragging');
    if (this.wasPlaying) this.play();
  };

  // Initialize all viewers on page
  function initAll() {
    var viewers = document.querySelectorAll('.wp360-viewer');
    for (var i = 0; i < viewers.length; i++) {
      if (!viewers[i].hasAttribute('data-wp360-init')) {
        viewers[i].setAttribute('data-wp360-init', '1');
        new WP360(viewers[i]);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
