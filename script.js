document.addEventListener('DOMContentLoaded', () => {
    // ---- Search Tabs Logic ----
    const searchTabs = document.querySelectorAll('.search-tabs .tab');
    const searchTabModeInput = document.getElementById('searchTabMode');
    
    searchTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            searchTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            if (searchTabModeInput) {
                searchTabModeInput.value = tab.getAttribute('data-type');
            }
        });
    });

    // ---- Search Form Submission (Redirects to listing.html) ----
    const searchForm = document.getElementById('mainSearch');
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const location = document.getElementById('location').value;
            const propertyType = document.getElementById('property-type').value;
            const budget = document.getElementById('budget').value;
            const mode = searchTabModeInput ? searchTabModeInput.value : 'Buy';
            
            const btn = searchForm.querySelector('.btn-search');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Searching...';
            
            // Build Query string and Redirect
            const params = new URLSearchParams({
                mode: mode,
                loc: location,
                type: propertyType,
                budget: budget
            });

            setTimeout(() => {
                window.location.href = `listing.html?${params.toString()}`;
            }, 500); // small delay for UX
        });
    }

    // ---- Requirement Form Dynamic Fields ----
    const reqPropertyType = document.getElementById('reqPropertyType');
    const dynamicFieldsContainer = document.getElementById('dynamicFieldsContainer');

    if (reqPropertyType && dynamicFieldsContainer) {
        reqPropertyType.addEventListener('change', (e) => {
            const type = e.target.value;
            let dynamicHTML = '';

            if (type === 'house' || type === 'villa' || type === 'apartment') {
                dynamicHTML = `
                    <div class="form-row">
                        <div class="form-group">
                            <label>Bedrooms Required</label>
                            <select>
                                <option>1 BHK</option>
                                <option>2 BHK</option>
                                <option>3 BHK</option>
                                <option>4+ BHK</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Furnishing Status</label>
                            <select>
                                <option>Any</option>
                                <option>Fully Furnished</option>
                                <option>Semi Furnished</option>
                                <option>Unfurnished</option>
                            </select>
                        </div>
                    </div>
                `;
            } else if (type === 'plot') {
                dynamicHTML = `
                    <div class="form-row">
                        <div class="form-group">
                            <label>Required Area (in Cents/Sqft)</label>
                            <input type="text" placeholder="e.g. 5 Cents or 2000 Sqft">
                        </div>
                        <div class="form-group">
                            <label>Plot Type</label>
                            <select>
                                <option>Residential</option>
                                <option>Agricultural</option>
                                <option>Industrial</option>
                            </select>
                        </div>
                    </div>
                `;
            } else if (type === 'commercial') {
                dynamicHTML = `
                    <div class="form-row">
                        <div class="form-group">
                            <label>Required Floor Space (Sqft)</label>
                            <input type="text" placeholder="e.g. 1500 Sqft">
                        </div>
                        <div class="form-group">
                            <label>Commercial Type</label>
                            <select>
                                <option>Office Space</option>
                                <option>Shop / Showroom</option>
                                <option>Warehouse</option>
                            </select>
                        </div>
                    </div>
                `;
            }

            dynamicFieldsContainer.innerHTML = dynamicHTML;
        });
    }
    
    // ---- Requirement Form Submit ----
    const requirementForm = document.getElementById('requirementForm');
    if (requirementForm) {
        requirementForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = requirementForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            btn.innerHTML = 'Submitting... <i class="fa-solid fa-spinner fa-spin"></i>';
            btn.disabled = true;

            setTimeout(() => {
                alert("Your requirement has been posted successfully! Our agents will contact you matching properties.");
                btn.innerHTML = originalText;
                btn.disabled = false;
                requirementForm.reset();
                if(dynamicFieldsContainer) dynamicFieldsContainer.innerHTML = '';
            }, 1000);
        });
    }

    // ---- Card Image Slider Logic ----
    const sliders = document.querySelectorAll('.card-slider');
    sliders.forEach(slider => {
        const prevBtn = slider.parentElement.querySelector('.slider-btn.prev');
        const nextBtn = slider.parentElement.querySelector('.slider-btn.next');
        const imgs = slider.querySelectorAll('img');
        let currentIndex = 0;

        if(prevBtn && nextBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // prevent card click
                currentIndex = (currentIndex === 0) ? imgs.length - 1 : currentIndex - 1;
                slider.style.transform = `translateX(-${currentIndex * 100}%)`;
            });
            nextBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                currentIndex = (currentIndex === imgs.length - 1) ? 0 : currentIndex + 1;
                slider.style.transform = `translateX(-${currentIndex * 100}%)`;
            });
        }
    });

    // ---- Details Page Image Gallery & Lightbox Logic ----
    const mainImage = document.getElementById('mainImage');
    const thumbs = document.querySelectorAll('.thumb');
    const zoomContainer = document.getElementById('mainZoomContainer');
    const zoomLens = document.getElementById('zoomLens');
    const openLightboxBtn = document.getElementById('openLightboxBtn');
    
    // Thumbnail click to swap main image
    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            thumbs.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            if(mainImage) mainImage.src = thumb.getAttribute('data-src');
        });
    });

    // Image Zoom Logic
    if (zoomContainer && mainImage && zoomLens) {
        zoomContainer.addEventListener('mousemove', (e) => {
            zoomLens.style.display = 'block';
            const rect = zoomContainer.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Positioning the lens
            let lensX = x - (zoomLens.offsetWidth / 2);
            let lensY = y - (zoomLens.offsetHeight / 2);
            
            // Boundary checks
            if (lensX < 0) lensX = 0;
            if (lensY < 0) lensY = 0;
            if (lensX > rect.width - zoomLens.offsetWidth) lensX = rect.width - zoomLens.offsetWidth;
            if (lensY > rect.height - zoomLens.offsetHeight) lensY = rect.height - zoomLens.offsetHeight;
            
            zoomLens.style.left = lensX + 'px';
            zoomLens.style.top = lensY + 'px';
            
            // Calculate Background Position based on mouse position
            const bgPosX = (x / rect.width) * 100;
            const bgPosY = (y / rect.height) * 100;
            
            zoomLens.style.backgroundImage = `url('${mainImage.src}')`;
            zoomLens.style.backgroundSize = `${rect.width * 2}px ${rect.height * 2}px`;
            zoomLens.style.backgroundPosition = `${bgPosX}% ${bgPosY}%`;
        });
        
        zoomContainer.addEventListener('mouseleave', () => {
            zoomLens.style.display = 'none';
        });
    }

    // Lightbox Logic
    const lightboxOverlay = document.getElementById('lightboxOverlay');
    if (lightboxOverlay) {
        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxClose = document.getElementById('lightboxClose');
        const lightboxPrev = document.getElementById('lightboxPrev');
        const lightboxNext = document.getElementById('lightboxNext');
        
        // Use an array of images from thumbnails
        const galleryImages = Array.from(thumbs).map(t => t.getAttribute('data-src'));
        
        let lbIndex = 0;

        const updateLightbox = () => {
            if(galleryImages.length > 0) {
                lightboxImg.src = galleryImages[lbIndex];
            }
        };

        if(openLightboxBtn) {
            openLightboxBtn.addEventListener('click', () => {
                const currentSrc = mainImage.src;
                // find index based on src
                lbIndex = galleryImages.findIndex(src => currentSrc.includes(src));
                if(lbIndex === -1) lbIndex = 0;
                updateLightbox();
                lightboxOverlay.classList.add('active');
            });
        }
        
        lightboxClose.addEventListener('click', () => {
            lightboxOverlay.classList.remove('active');
        });

        lightboxPrev.addEventListener('click', () => {
            lbIndex = (lbIndex === 0) ? galleryImages.length - 1 : lbIndex - 1;
            updateLightbox();
        });

        lightboxNext.addEventListener('click', () => {
            lbIndex = (lbIndex === galleryImages.length - 1) ? 0 : lbIndex + 1;
            updateLightbox();
        });
    }

    // ---- Availability Modal Logic ----
    const modal = document.getElementById('availabilityModal');
    const closeBtn = document.querySelector('.close-modal');
    const checkAvailabilityBtns = document.querySelectorAll('.check-avail-btn');
    const form = document.getElementById('availabilityForm');
    const successState = document.getElementById('successState');
    const closeSuccessBtn = document.getElementById('closeSuccessBtn');
    
    const modalPropTitle = document.getElementById('modalPropTitle');
    const modalPropLocation = document.getElementById('modalPropLocation');
    const modalPropPrice = document.getElementById('modalPropPrice');
    const successPropName = document.getElementById('successPropName');

    if(modal) {
        checkAvailabilityBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const title = btn.getAttribute('data-title');
                const location = btn.getAttribute('data-location');
                const price = btn.getAttribute('data-price');

                modalPropTitle.textContent = title;
                modalPropLocation.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${location}`;
                modalPropPrice.textContent = price;
                successPropName.textContent = title;

                form.reset();
                form.style.display = 'flex';
                successState.classList.add('hidden');
                
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; 
            });
        });

        const closeModal = () => {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto'; 
        };

        if(closeBtn) closeBtn.addEventListener('click', closeModal);
        if(closeSuccessBtn) closeSuccessBtn.addEventListener('click', closeModal);

        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
        });

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const submitBtn = document.getElementById('submitBtn');
                const originalBtnText = submitBtn.innerHTML;
                
                submitBtn.innerHTML = 'Processing... <i class="fa-solid fa-circle-notch fa-spin"></i>';
                submitBtn.disabled = true;

                setTimeout(() => {
                    form.style.display = 'none';
                    successState.classList.remove('hidden');
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.disabled = false;
                }, 1500);
            });
        }
    }
});
