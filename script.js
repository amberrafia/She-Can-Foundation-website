
window.addEventListener('load', function() {
    console.log('Page loaded, setting up functionality...');
    
    const mentorBtn = document.querySelector('[data-role="mentor"] .learn-more-btn');
    const tutorBtn = document.querySelector('[data-role="tutor"] .learn-more-btn');
    const eventBtn = document.querySelector('[data-role="event-support"] .learn-more-btn');
    
    console.log('Mentor button:', mentorBtn);
    console.log('Tutor button:', tutorBtn);
    console.log('Event button:', eventBtn);
    
    if (mentorBtn) {
        mentorBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Mentor button clicked');
            const modal = document.getElementById('mentor-details');
            if (modal) {
                modal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
                console.log('Mentor modal shown');
            }
        });
    }

    if (tutorBtn) {
        tutorBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Tutor button clicked');
            const modal = document.getElementById('tutor-details');
            if (modal) {
                modal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
                console.log('Tutor modal shown');
            }
        });
    }
    
    if (eventBtn) {
        eventBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Event button clicked');
            const modal = document.getElementById('event-support-details');
            if (modal) {
                modal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
                console.log('Event modal shown');
            }
        });
    }
   
    const closeButtons = document.querySelectorAll('.close-btn');
    console.log('Found close buttons:', closeButtons.length);
    
    closeButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            console.log('Close button clicked');
            const modal = this.closest('.detail-section');
            if (modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
                console.log('Modal closed');
            }
        });
    });

    const modals = document.querySelectorAll('.detail-section');
    modals.forEach(function(modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
                console.log('Modal closed by outside click');
            }
        });
    });
    
    const contactBtn = document.querySelector('a[href="mailto:volunteer@shecanfoundation.org"]');
    if (contactBtn) {
        contactBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Contact button clicked');
           
            const contactModal = document.createElement('div');
            contactModal.className = 'detail-section';
            contactModal.style.display = 'flex';
            contactModal.innerHTML = `
                <div class="detail-content">
                    <h3>Contact She Can Foundation</h3>
                    <button class="close-btn">&times;</button>
                    <div class="detail-info">
                        <h4>General Information</h4>
                        <p><strong>Main Office:</strong> (555) 123-4567</p>
                        <p><strong>Email:</strong> info@shecanfoundation.org</p>
                        <p><strong>Address:</strong> 123 Education St, Learning City, LC 12345</p>
                        
                        <h4>Department Contacts</h4>
                        <div class="contact-departments">
                            <div class="department">
                                <strong>Volunteer Coordination</strong><br>
                                <em>Email:</em> volunteer@shecanfoundation.org<br>
                                <em>Phone:</em> (555) 123-4567 ext. 100
                            </div>
                            <div class="department">
                                <strong>Mentor Program</strong><br>
                                <em>Email:</em> mentors@shecanfoundation.org<br>
                                <em>Phone:</em> (555) 123-4567 ext. 101
                            </div>
                            <div class="department">
                                <strong>Tutoring Program</strong><br>
                                <em>Email:</em> tutors@shecanfoundation.org<br>
                                <em>Phone:</em> (555) 123-4567 ext. 102
                            </div>
                            <div class="department">
                                <strong>Events & Outreach</strong><br>
                                <em>Email:</em> events@shecanfoundation.org<br>
                                <em>Phone:</em> (555) 123-4567 ext. 103
                            </div>
                        </div>
                        
                        <h4>Office Hours</h4>
                        <p><strong>Monday - Friday:</strong> 9:00 AM - 5:00 PM</p>
                        <p><strong>Saturday:</strong> 10:00 AM - 2:00 PM</p>
                        <p><strong>Sunday:</strong> Closed</p>
                        
                        <div class="contact-section">
                            <h4>Send Us a Message</h4>
                            <p>For immediate assistance, please call our main number or email the appropriate department above.</p>
                            <p>We typically respond to emails within 24-48 hours during business days.</p>
                        </div>
                    </div>
                </div>
            `;
            
            document.body.appendChild(contactModal);
            document.body.style.overflow = 'hidden';
            
      
            const closeBtn = contactModal.querySelector('.close-btn');
            closeBtn.addEventListener('click', function() {
                document.body.removeChild(contactModal);
                document.body.style.overflow = 'auto';
            });
            
            contactModal.addEventListener('click', function(e) {
                if (e.target === contactModal) {
                    document.body.removeChild(contactModal);
                    document.body.style.overflow = 'auto';
                }
            });
        });
    }
    
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            
            if (this.classList.contains('learn-more-btn')) return;
            
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    const header = document.querySelector('header');
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        
        if (scrollTop > 100) {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.15)';
        } else {
            header.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
        }
    });
    
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const openModals = document.querySelectorAll('.detail-section[style*="flex"]');
            openModals.forEach(function(modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }
    });
    
    console.log('All functionality set up successfully!');
    
    // Global page edit functionality
    let isGlobalEditing = false;
    const globalEditBtn = document.querySelector('.global-edit-btn');
    
    if (globalEditBtn) {
        globalEditBtn.addEventListener('click', function() {
            isGlobalEditing = !isGlobalEditing;
            
            if (isGlobalEditing) {
                // Enter global edit mode
                this.textContent = 'Save Changes';
                this.classList.add('editing');
                document.body.classList.add('global-edit-mode');
                
                // Add global edit indicator
                const indicator = document.createElement('div');
                indicator.className = 'global-edit-indicator';
                indicator.textContent = '✏️ Edit Mode: Click on any text to modify it';
                document.body.appendChild(indicator);
                
                // Make all editable text elements editable
                document.querySelectorAll('.editable-text').forEach(function(el) {
                    el.contentEditable = true;
                    el.style.cursor = 'text';
                });
                
                console.log('Global edit mode enabled');
                
            } else {
                // Exit global edit mode
                this.textContent = 'Edit Page';
                this.classList.remove('editing');
                document.body.classList.remove('global-edit-mode');
                
                // Remove global edit indicator
                const indicator = document.querySelector('.global-edit-indicator');
                if (indicator) {
                    document.body.removeChild(indicator);
                }
                
                // Make all editable text elements non-editable
                document.querySelectorAll('.editable-text').forEach(function(el) {
                    el.contentEditable = false;
                    el.style.cursor = 'default';
                });
                
                // Show save confirmation
                const saveMsg = document.createElement('div');
                saveMsg.style.cssText = `
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: #4caf50;
                    color: white;
                    padding: 1rem;
                    border-radius: 5px;
                    z-index: 3000;
                    font-weight: bold;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                `;
                saveMsg.textContent = '✓ Page changes saved successfully!';
                document.body.appendChild(saveMsg);
                
                setTimeout(function() {
                    if (document.body.contains(saveMsg)) {
                        document.body.removeChild(saveMsg);
                    }
                }, 3000);
                
                console.log('Global edit mode disabled, changes saved');
            }
        });
    }
    
    
    let isEditing = false;
    
    setTimeout(function() {
        const editButtons = document.querySelectorAll('.edit-btn');
        console.log('Found edit buttons:', editButtons.length);
        
        editButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                const modal = this.closest('.detail-content');
                isEditing = !isEditing;
                
                if (isEditing) {
                    
                    this.textContent = 'Save';
                    this.classList.add('editing');
                    modal.classList.add('editing');
                    
                    const indicator = document.createElement('div');
                    indicator.className = 'edit-mode-indicator';
                    indicator.textContent = '✏️ Edit Mode: Click on any text to modify it';
                    modal.querySelector('.detail-info').insertBefore(indicator, modal.querySelector('.detail-info').firstChild);
                    
                    modal.querySelectorAll('.editable-text').forEach(function(el) {
                        el.contentEditable = true;
                    });
                    
                    modal.querySelectorAll('.editable-list li').forEach(function(li) {
                        li.contentEditable = true;
                        
                        const removeBtn = document.createElement('button');
                        removeBtn.className = 'remove-item-btn';
                        removeBtn.textContent = '×';
                        removeBtn.onclick = function() {
                            li.remove();
                        };
                        li.appendChild(removeBtn);
                    });
                    
                    modal.querySelectorAll('.editable-profiles > div').forEach(function(profile) {
                        profile.contentEditable = true;
                        
                        const removeBtn = document.createElement('button');
                        removeBtn.className = 'remove-item-btn';
                        removeBtn.textContent = '×';
                        removeBtn.onclick = function() {
                            profile.remove();
                        };
                        profile.appendChild(removeBtn);
                    });
                    
            
                    modal.querySelectorAll('.editable-list').forEach(function(list) {
                        const addBtn = document.createElement('button');
                        addBtn.className = 'add-item-btn';
                        addBtn.textContent = '+ Add Item';
                        addBtn.onclick = function() {
                            const newLi = document.createElement('li');
                            newLi.contentEditable = true;
                            newLi.textContent = 'New item - click to edit';
                            
                            const removeBtn = document.createElement('button');
                            removeBtn.className = 'remove-item-btn';
                            removeBtn.textContent = '×';
                            removeBtn.onclick = function() {
                                newLi.remove();
                            };
                            newLi.appendChild(removeBtn);
                            
                            list.appendChild(newLi);
                            newLi.focus();
                        };
                        list.parentNode.insertBefore(addBtn, list.nextSibling);
                    });
                    
                    modal.querySelectorAll('.editable-profiles').forEach(function(profileContainer) {
                        const addBtn = document.createElement('button');
                        addBtn.className = 'add-item-btn';
                        addBtn.textContent = '+ Add Profile';
                        addBtn.onclick = function() {
                            const newProfile = document.createElement('div');
                            newProfile.className = profileContainer.children[0].className;
                            newProfile.contentEditable = true;
                            newProfile.innerHTML = '<strong>New Person</strong> - Title<br><em>Specializes in: Click to edit</em>';
                            
                            const removeBtn = document.createElement('button');
                            removeBtn.className = 'remove-item-btn';
                            removeBtn.textContent = '×';
                            removeBtn.onclick = function() {
                                newProfile.remove();
                            };
                            newProfile.appendChild(removeBtn);
                            
                            profileContainer.appendChild(newProfile);
                            newProfile.focus();
                        };
                        profileContainer.parentNode.insertBefore(addBtn, profileContainer.nextSibling);
                    });
                    
                } else {
                    this.textContent = 'Edit';
                    this.classList.remove('editing');
                    modal.classList.remove('editing');
                    
                    const indicator = modal.querySelector('.edit-mode-indicator');
                    if (indicator) {
                        indicator.remove();
                    }
                    
                    modal.querySelectorAll('[contenteditable="true"]').forEach(function(el) {
                        el.contentEditable = false;
                    });
                    
                    modal.querySelectorAll('.add-item-btn, .remove-item-btn').forEach(function(btn) {
                        btn.remove();
                    });
                    
                    console.log('Changes saved!');
                    
                    const saveMsg = document.createElement('div');
                    saveMsg.style.cssText = `
                        position: fixed;
                        top: 20px;
                        right: 20px;
                        background: #4caf50;
                        color: white;
                        padding: 1rem;
                        border-radius: 5px;
                        z-index: 3000;
                        font-weight: bold;
                    `;
                    saveMsg.textContent = '✓ Changes saved successfully!';
                    document.body.appendChild(saveMsg);
                    
                    setTimeout(function() {
                        if (document.body.contains(saveMsg)) {
                            document.body.removeChild(saveMsg);
                        }
                    }, 3000);
                }
            });
        });
    }, 500);
});