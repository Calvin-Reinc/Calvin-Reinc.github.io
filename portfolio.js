const navigation = document.querySelector('.retro-nav');
const toggle = navigation?.querySelector('.nav-toggle');

if (navigation && toggle) {
    const closeMenu = () => {
        if (!navigation.classList.contains('menu-open')) {
            return;
        }

        navigation.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
        const isOpen = navigation.classList.toggle('menu-open');
        toggle.setAttribute('aria-expanded', String(isOpen));
    });

    navigation.querySelectorAll('.nav-links a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
        if (!navigation.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape' || !navigation.classList.contains('menu-open')) {
            return;
        }

        closeMenu();
        toggle.focus();
    });
}

const animatedPortrait = document.querySelector('.hero-portrait-video');
const portrait = animatedPortrait?.closest('.hero-portrait');
const platform = navigator.userAgentData?.platform || navigator.platform || '';
const isWindowsOrLinux = /windows|linux/i.test(platform);

if (animatedPortrait && portrait && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const source = isWindowsOrLinux
        ? animatedPortrait.dataset.sourceWinLinux
        : animatedPortrait.dataset.sourceMac;

    if (source) {
        animatedPortrait.addEventListener('loadeddata', () => {
            portrait.classList.add('has-video');
        }, { once: true });
        animatedPortrait.src = source;
        animatedPortrait.load();
    }
}

const copyEmailButton = document.querySelector('[data-copy-email]');
const copyEmailStatus = document.querySelector('#copy-email-status');

if (copyEmailButton && copyEmailStatus && copyEmailButton.dataset.copyEmail) {
    copyEmailButton.addEventListener('click', () => {
        const email = copyEmailButton.dataset.copyEmail;

        if (!navigator.clipboard?.writeText) {
            copyEmailStatus.textContent = 'Clipboard unavailable. Please copy the email address manually.';
            return;
        }

        navigator.clipboard.writeText(email).then(
            () => {
                copyEmailStatus.textContent = 'Email copied to clipboard.';
            },
            () => {
                copyEmailStatus.textContent = 'Could not copy email. Please copy the address manually.';
            }
        );
    });
}

const feedbackForm = document.querySelector('[data-feedback-form]');
const feedbackStatus = document.querySelector('#feedback-status');
const feedbackSubmit = feedbackForm?.querySelector('button[type="submit"]');

if (feedbackForm && feedbackStatus && feedbackSubmit) {
    feedbackForm.addEventListener('submit', (event) => {
        event.preventDefault();
        feedbackStatus.textContent = '';
        feedbackSubmit.disabled = true;
        feedbackSubmit.textContent = 'Sending...';

        const payload = Object.fromEntries(new FormData(feedbackForm).entries());

        fetch(feedbackForm.action, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        }).then(async (response) => {
            let result;

            try {
                result = await response.json();
            } catch {
                throw new Error('The form service returned an unreadable response.');
            }

            const submitted = result?.success === true || result?.success === 'true';
            if (!response.ok || !submitted) {
                const message = typeof result?.message === 'string'
                    ? result.message
                    : `The form service could not accept this message (HTTP ${response.status}).`;
                throw new Error(message);
            }

            return result;
        }).then((result) => {
            feedbackForm.reset();
            feedbackStatus.textContent = result.message || 'Thanks. Your message has been sent.';
        }).catch((error) => {
            const reason = error instanceof Error ? error.message : 'Please try again.';
            feedbackStatus.textContent = `Could not send feedback: ${reason} If the issue continues, email konyanacv@gmail.com.`;
        }).finally(() => {
            feedbackSubmit.disabled = false;
            feedbackSubmit.textContent = 'Send Feedback';
        });
    });
}

const certificateViewer = document.querySelector('#cert-viewer');
const certificateCards = Array.from(document.querySelectorAll('[data-cert-view]'));

if (certificateViewer && certificateCards.length > 0) {
    const viewerImage = certificateViewer.querySelector('#cert-viewer-image');
    const viewerPlaceholder = certificateViewer.querySelector('#cert-viewer-placeholder');
    const viewerBrand = certificateViewer.querySelector('#cert-viewer-brand');
    const viewerTitle = certificateViewer.querySelector('#cert-viewer-title');
    const viewerIssuer = certificateViewer.querySelector('#cert-viewer-issuer');
    const viewerDate = certificateViewer.querySelector('#cert-viewer-date');
    const viewerNote = certificateViewer.querySelector('#cert-viewer-note');
    const viewerCounter = certificateViewer.querySelector('#cert-viewer-counter');
    const viewerVerify = certificateViewer.querySelector('#cert-viewer-verify');
    const viewerStage = certificateViewer.querySelector('[data-viewer-stage]');
    let activeCardIndex = 0;
    let lastActiveCard = null;
    let touchStart = null;

    const showCertificate = (index) => {
        activeCardIndex = (index + certificateCards.length) % certificateCards.length;
        const card = certificateCards[activeCardIndex];
        const imageSource = card.dataset.certImage;
        const verificationUrl = card.dataset.certVerify;

        viewerTitle.textContent = card.dataset.certTitle || 'Certificate';
        viewerIssuer.textContent = card.dataset.certIssuer || '';
        viewerDate.textContent = card.dataset.certDate || '';
        viewerCounter.textContent = `${String(activeCardIndex + 1).padStart(2, '0')} / ${String(certificateCards.length).padStart(2, '0')}`;
        viewerNote.textContent = card.dataset.certPreviewNote || '';
        viewerVerify.hidden = !verificationUrl;

        if (verificationUrl) {
            viewerVerify.href = verificationUrl;
        } else {
            viewerVerify.removeAttribute('href');
        }

        if (imageSource) {
            viewerImage.src = imageSource;
            viewerImage.alt = card.dataset.certImageAlt || card.dataset.certTitle || 'Certificate preview';
            viewerImage.hidden = false;
            viewerPlaceholder.hidden = true;
        } else {
            viewerImage.removeAttribute('src');
            viewerImage.alt = '';
            viewerImage.hidden = true;
            viewerBrand.textContent = card.dataset.certBrand || card.dataset.certTitle || 'Credential';
            viewerPlaceholder.hidden = false;
        }
    };

    certificateCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            lastActiveCard = card;
            showCertificate(index);
            certificateViewer.showModal();
        });
    });

    certificateViewer.querySelector('[data-viewer-close]')?.addEventListener('click', () => {
        certificateViewer.close();
    });

    certificateViewer.querySelector('[data-viewer-previous]')?.addEventListener('click', () => {
        showCertificate(activeCardIndex - 1);
    });

    certificateViewer.querySelector('[data-viewer-next]')?.addEventListener('click', () => {
        showCertificate(activeCardIndex + 1);
    });

    certificateViewer.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            showCertificate(activeCardIndex - 1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            showCertificate(activeCardIndex + 1);
        }
    });

    certificateViewer.addEventListener('click', (event) => {
        if (event.target === certificateViewer) {
            certificateViewer.close();
        }
    });

    certificateViewer.addEventListener('close', () => {
        lastActiveCard?.focus();
    });

    viewerStage?.addEventListener('touchstart', (event) => {
        const touch = event.changedTouches[0];
        touchStart = { x: touch.clientX, y: touch.clientY };
    }, { passive: true });

    viewerStage?.addEventListener('touchend', (event) => {
        if (!touchStart) {
            return;
        }

        const touch = event.changedTouches[0];
        const deltaX = touch.clientX - touchStart.x;
        const deltaY = touch.clientY - touchStart.y;
        touchStart = null;

        if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY)) {
            return;
        }

        showCertificate(activeCardIndex + (deltaX < 0 ? 1 : -1));
    }, { passive: true });
}
