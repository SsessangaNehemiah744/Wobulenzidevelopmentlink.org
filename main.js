// --- Scroll Animation Logic ---
window.addEventListener('scroll', reveal);

function reveal() {
    var reveals = document.querySelectorAll('.reveal');

    for (var i = 0; i < reveals.length; i++) {
        var windowheight = window.innerHeight;
        var revealtop = reveals[i].getBoundingClientRect().top;
        var revealpoint = 150;

        if (revealtop < windowheight - revealpoint) {
            reveals[i].classList.add('active');
            
            // Trigger Counter Animation if it's a stat item
            if (reveals[i].classList.contains('stat-item')) {
                const counters = reveals[i].querySelectorAll('h3');
                counters.forEach(counter => {
                    const updateCount = () => {
                        const target = +counter.getAttribute('data-target');
                        const count = +counter.innerText;
                        const speed = 200; // Lower is faster
                        const inc = target / speed;

                        if (count < target) {
                            counter.innerText = Math.ceil(count + inc);
                            setTimeout(updateCount, 20);
                        } else {
                            counter.innerText = target + "+";
                        }
                    };
                    // Only run if not already run
                    if(counter.innerText === '0') updateCount();
                });
            }
        } else {
            reveals[i].classList.remove('active');
        }
    }
}

// Trigger once on load
reveal();

// --- Navbar Scroll Effect ---
const header = document.querySelector('header');
if (header) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    });
}

// --- Mobile Menu Logic ---
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.hamburger');
    const body = document.body;
    if (!navLinks || !hamburger) return;
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
    
    // Toggle icon between bars and times (X)
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
}

// --- Chat Widget Logic ---
const chatBtn = document.getElementById('chatBtn');
if (chatBtn) {
    function toggleChat() {
        const popup = document.getElementById('chatPopup');
        if (popup) popup.classList.toggle('active');
    }
    chatBtn.addEventListener('click', toggleChat);
}

// --- Modal Logic ---
const modal = document.getElementById('donationModal');

function openModal() {
    if (modal) modal.style.display = 'flex';
}

function closeModal() {
    if (modal) modal.style.display = 'none';
}

// Close modal if clicking outside content
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

// Amount Selection Logic
function selectAmount(btn) {
    document.querySelectorAll('.donation-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
}

// Mock Process Donation
function processDonation() {
    const btn = document.querySelector('.donate-submit-btn');
    if (!btn) return;
    const originalText = btn.innerHTML;
    
    btn.innerHTML = "<i class='fas fa-spinner fa-spin'></i> Processing...";
    btn.style.opacity = "0.8";

    setTimeout(() => {
        btn.innerHTML = "<i class='fas fa-check'></i> Thank You!";
        btn.style.backgroundColor = "#27ae60";
        
        setTimeout(() => {
            closeModal();
            btn.innerHTML = originalText;
            btn.style.backgroundColor = "";
            btn.style.opacity = "1";
            alert("Thank you for your generous donation! A receipt has been sent to your email.");
        }, 1000);
    }, 1500);
}

// --- Search Overlay Logic ---
const searchOverlay = document.getElementById('search-overlay');
const searchInput = document.getElementById('search-input');
const preSearchContent = document.getElementById('pre-search-content');
const searchResults = document.getElementById('search-results');
const searchResultsList = document.getElementById('search-results-list');
const zeroResults = document.getElementById('zero-results');

function toggleSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.toggle('active');
    if (searchOverlay.classList.contains('active')) {
        setTimeout(() => searchInput.focus(), 100);
    } else {
        searchInput.value = '';
        if (preSearchContent) preSearchContent.style.display = 'block';
        if (searchResults) searchResults.style.display = 'none';
    }
}

const siteData = [
    { title: 'From Struggle to Success: Sarah\'s Journey', url: 'stories.html', category: 'Story' },
    { title: 'Empowering Youth: David\'s Tech Dream', url: 'stories.html', category: 'Story' },
    { title: 'Health for All: Maria\'s Recovery', url: 'stories.html', category: 'Story' },
    { title: 'Our Mission & Vision', url: 'index.html#mission', category: 'About' },
    { title: 'Pillar: Youth Upskilling', url: 'index.html#pillars', category: 'Program' },
    { title: 'Pillar: Health Outreach', url: 'index.html#pillars', category: 'Program' },
    { title: 'Pillar: Modern Agriculture', url: 'index.html#pillars', category: 'Program' },
    { title: 'Donate to Our Cause', url: '#', category: 'Action', action: openModal },
    { title: 'Annual Report 2025', url: '#', category: 'Report' },
];

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        if (query.length < 3) {
            preSearchContent.style.display = 'block';
            searchResults.style.display = 'none';
            return;
        }
        preSearchContent.style.display = 'none';
        searchResults.style.display = 'block';
        const filteredData = siteData.filter(item => item.title.toLowerCase().includes(query));
        searchResultsList.innerHTML = '';
        if (filteredData.length === 0) {
            zeroResults.style.display = 'block';
        } else {
            zeroResults.style.display = 'none';
            filteredData.forEach(item => {
                const li = document.createElement('li');
                li.innerHTML = `<a href="${item.url}"><span class="search-result-tag ${item.category.toLowerCase()}">${item.category}</span><span>${item.title}</span></a>`;
                if (item.action) {
                    li.querySelector('a').addEventListener('click', (event) => {
                        event.preventDefault();
                        toggleSearch();
                        item.action();
                    });
                }
                searchResultsList.appendChild(li);
            });
        }
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay && searchOverlay.classList.contains('active')) toggleSearch();
});

// --- Success Stories Carousel ---
const storyTextEl = document.querySelector('.story-text');
const storyVisualEl = document.querySelector('.story-visual');

if (storyTextEl && storyVisualEl) {
    const stories = [
        {
            title: "From Struggle to Success: Sarah's Journey",
            quote: "\"I used to farm using traditional methods that barely yielded enough to feed my family. After the agricultural workshop, I learned about crop rotation and irrigation.\"",
            desc: "Sarah, a mother of three, joined our Agriculture program in 2023. Today, she not only feeds her family but sells surplus produce at the local market, funding her children's education. Her story is one of hundreds.",
            img: "https://images.unsplash.com/photo-1595846519845-68e298c2edd8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            cardQuote: "\"This organization changed my life completely.\"",
            cardAuthor: "- Sarah M."
        },
        {
            title: "Empowering Youth: David's Tech Dream",
            quote: "\"I never thought I'd touch a computer, let alone code. The bootcamps gave me skills I thought were out of reach.\"",
            desc: "David, 22, participated in our Youth Upskilling initiative. He is now a junior developer at a local tech firm, inspiring other youth in his village to pursue digital literacy.",
            img: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
            cardQuote: "\"I built a future I didn't know existed.\"",
            cardAuthor: "- David K."
        },
        {
            title: "Health for All: Maria's Recovery",
            quote: "\"The mobile clinic arrived just in time. Without their immediate care and medication, I don't know if I would be here today.\"",
            desc: "Maria received critical treatment during our last Health Outreach drive. Now healthy, she volunteers as a community health advocate, helping others access care.",
            img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
            cardQuote: "\"They brought hope when I had none.\"",
            cardAuthor: "- Maria L."
        }
    ];

    let currentStoryIndex = 0;

    setInterval(() => {
        storyTextEl.style.opacity = 0;
        storyTextEl.style.transform = "scale(0.95)";
        storyVisualEl.style.opacity = 0;
        storyVisualEl.style.transform = "scale(0.95)";

        setTimeout(() => {
            currentStoryIndex = (currentStoryIndex + 1) % stories.length;
            const s = stories[currentStoryIndex];

            document.getElementById('story-title').innerText = s.title;
            document.getElementById('story-quote').innerText = s.quote;
            document.getElementById('story-desc').innerText = s.desc;
            document.getElementById('story-img').src = s.img;
            document.getElementById('story-card-quote').innerText = s.cardQuote;
            document.getElementById('story-card-author').innerText = s.cardAuthor;

            storyTextEl.style.opacity = 1;
            storyTextEl.style.transform = "scale(1)";
            storyVisualEl.style.opacity = 1;
            storyVisualEl.style.transform = "scale(1)";
        }, 600); // Wait for fade out
    }, 6000); // Change every 6 seconds
}