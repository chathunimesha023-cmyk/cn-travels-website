
/* ===================================
      1. NAVBAR ACTIVE LINK
=================================== */

document.addEventListener("DOMContentLoaded", function () {

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    const navLinks =
        document.querySelectorAll("#mainNavbar .nav-link");

    navLinks.forEach(function (link) {

        const linkPage = link.getAttribute("href");

        link.classList.remove("active");

        if (linkPage === currentPage) {

            link.classList.add("active");

        }

    });

});


/* ===================================
      2. MOBILE NAVBAR CLOSE
=================================== */

document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll("#mainNavbar .nav-link")
        .forEach(function (link) {

            link.addEventListener("click", function () {

                const navbar =
                    document.querySelector("#navbarNav");

                if (
                    navbar &&
                    navbar.classList.contains("show") &&
                    typeof bootstrap !== "undefined"
                ) {

                    const collapse =
                        bootstrap.Collapse.getOrCreateInstance(navbar);

                    collapse.hide();

                }

            });

        });

});


/* ===================================
      3. LIGHTGALLERY
=================================== */

document.addEventListener("DOMContentLoaded", function () {

    const gallery =
        document.getElementById("lightgallery");

    if (gallery && typeof lightGallery === "function") {

        lightGallery(gallery, {

            selector: "a",
            speed: 500,
            controls: true,
            loop: true,
            counter: true,
            download: false,
            enableDrag: true,
            enableSwipe: true,
            hideBarsDelay: 3000

        });

    }

});


/* ===================================
      4. LATEST NEWS DATA
=================================== */

const newsData = [

    {
        id: 1,

        category: "Hill Country",

        date: "November 2026",

        title: "Explore Beautiful Ella",

        description:
            "Discover the breathtaking mountain views and beautiful attractions in Ella, Sri Lanka.",

        fullText:
            "Ella is a scenic hill-country town famous for the iconic Nine Arch Bridge, Little Adam's Peak, Ravana Falls, and misty tea-covered valleys. Visitors can enjoy scenic train journeys, sunrise hikes, and cozy cafes overlooking Ella Gap.",

        image:
            "https://res.cloudinary.com/tourhq/image/upload/fl_progressive,f_auto,h_507,w_900,g_auto,c_fill,q_auto/tb9dil7bgsxm1njorjqr",

        link: "#news-1"

    },

    {
        id: 2,

        category: "Heritage",

        date: "November 2026",

        title: "Visit Sigiriya Rock",

        description:
            "Explore the historical beauty of Sigiriya, one of Sri Lanka's most famous attractions.",

        fullText:
            "Rising dramatically from the central plains, the UNESCO World Heritage Sigiriya Rock Fortress features ancient royal palace ruins, mirror wall inscriptions, vibrant frescoes, and landscaped water gardens dating back to the 5th century.",

        image:
            "https://cdn.getyourguide.com/image/format=auto%2Cfit=crop%2Cgravity=auto%2Cquality=60%2Cwidth=400%2Cheight=265%2Cdpr=2/tour_img/4cf540d66d4f47e1618cea4f07d781ec9bceb655c389782519248a136317802d.png",

        link: "#news-2"

    },

    {
        id: 3,

        category: "Coastal",

        date: "November 2026",

        title: "Discover Mirissa Beach",

        description:
            "Enjoy beautiful beaches, whale watching and unforgettable coastal experiences.",

        fullText:
            "Located on Sri Lanka's southern coast, Mirissa offers golden crescent beaches, Coconut Tree Hill viewpoints, surfing waves, and seasonal blue whale watching tours departing each morning from the harbor.",

        image:
            "https://images.squarespace-cdn.com/content/v1/5a3bb03b4c326d76de73ddaa/0e36b09e-b3f1-4b86-a120-cb663f47f894/The+Common+Wanderer-160-2.jpg",

        link: "#news-3"

    },

    {
        id: 4,

        category: "Highlands",

        date: "November 2026",

        title: "Beautiful Nuwara Eliya",

        description:
            "Experience the cool climate, green mountains and amazing tea plantations.",

        fullText:
            "Known as Little England, Nuwara Eliya charms visitors with emerald Ceylon tea estates, Gregory Lake boat rides, Hakgala Botanical Garden, and crisp mountain air throughout the year.",

        image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtP3L5TChQ79n-UoTDY9kqoyTNokKuevdU4EPuZVPA-7SN74kSpJP17cPB&s=10",

        link: "#news-4"

    }

];


/* ===================================
      5. DISPLAY DYNAMIC NEWS
=================================== */

function displayNews() {

    const carousel =
        document.getElementById("newsCarousel");

    if (!carousel) {

        return;

    }

    // Clear existing cards

    carousel.innerHTML = "";


    // Generate news cards

    newsData.forEach(function (news) {

        const newsCard = `

            <div class="item">

                <div class="news-card">

                    <div class="news-card-img">

                        <img
                            src="${news.image}"
                            alt="${news.title}"
                            loading="lazy"
                        >

                        <span class="news-badge">${news.category}</span>

                    </div>

                    <div class="news-content">

                        <span class="news-date">${news.date}</span>

                        <h5>${news.title}</h5>

                        <p>${news.description}</p>

                        <button
                            type="button"
                            class="btn btn-primary read-more-btn"
                            data-news-id="${news.id}">

                            Read More

                        </button>

                    </div>

                </div>

            </div>

        `;

        carousel.insertAdjacentHTML(
            "beforeend",
            newsCard
        );

    });

}


/* ===================================
      6. INITIALIZE OWL CAROUSEL
=================================== */

document.addEventListener("DOMContentLoaded", function () {

    const carousel =
        document.getElementById("newsCarousel");

    // Check News Carousel

    if (!carousel) {

        return;

    }


    // Check jQuery

    if (typeof jQuery === "undefined") {

        console.error("jQuery is not loaded.");

        return;

    }


    // Check Owl Carousel

    if (typeof jQuery.fn.owlCarousel !== "function") {

        console.error("Owl Carousel is not loaded.");

        return;

    }


    // Display News Cards

    displayNews();


    // Initialize Owl Carousel

    jQuery("#newsCarousel").owlCarousel({

        loop: true,

        margin: 20,

        nav: true,

        dots: true,

        autoplay: true,

        autoplayTimeout: 3000,

        autoplaySpeed: 800,

        smartSpeed: 800,

        autoplayHoverPause: true,

        responsive: {

            0: {

                items: 1

            },

            768: {

                items: 2

            },

            1000: {

                items: 3

            }

        }

    });


    // Open News Details Modal on Read More Click

    jQuery(document).on("click", ".read-more-btn", function () {

        const newsId = Number(this.getAttribute("data-news-id"));
        const article = newsData.find(function (item) {
            return item.id === newsId;
        });

        const modalEl = document.getElementById("newsModal");

        if (!article || !modalEl || typeof bootstrap === "undefined") {
            return;
        }

        document.getElementById("newsModalMeta").textContent =
            article.category + " • " + article.date;
        document.getElementById("newsModalTitle").textContent = article.title;

        const modalImg = document.getElementById("newsModalImage");
        modalImg.src = article.image;
        modalImg.alt = article.title;

        document.getElementById("newsModalBody").textContent = article.fullText;

        bootstrap.Modal.getOrCreateInstance(modalEl).show();

    });

});
