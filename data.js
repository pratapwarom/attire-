// Sample product data
const products = [
  {
    id: 1,
    name: "Classic Oxford Shirt",
    category: "shirts",
    price: 49.99,
    salePrice: null,
    description:
      "A timeless Oxford shirt crafted from premium cotton for everyday elegance. Features a comfortable regular fit with a button-down collar.",
    colors: ["white", "blue", "black"],
    sizes: ["xs", "s", "m", "l", "xl"],
    images: [
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    ],
    isNew: false,
    isFeatured: true,
    rating: 4.5,
    reviewCount: 24,
    sku: "SH-OXF-001",
    tags: ["casual", "formal", "cotton"],
    material: "100% Cotton",
    care: "Machine wash cold, tumble dry low",
    weight: "0.3 kg",
    dimensions: "70 × 50 × 1 cm",
  },
  {
    id: 2,
    name: "Slim Fit Chino Pants",
    category: "pants",
    price: 59.99,
    salePrice: 49.99,
    description:
      "Modern slim fit chinos made from stretch cotton twill for comfort and style. Features a flat front design and tapered leg.",
    colors: ["beige", "navy", "olive"],
    sizes: ["s", "m", "l", "xl"],
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1614251055880-ee96e4803393?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    ],
    isNew: false,
    isFeatured: true,
    rating: 4.3,
    reviewCount: 18,
    sku: "PT-CHN-002",
    tags: ["casual", "office", "stretch"],
    material: "98% Cotton, 2% Elastane",
    care: "Machine wash cold, line dry",
    weight: "0.4 kg",
    dimensions: "105 × 35 × 1 cm",
  },
  {
    id: 3,
    name: "Linen Blend Shirt & Shorts Set",
    category: "coords",
    price: 89.99,
    salePrice: null,
    description:
      "A stylish coordinated set featuring a relaxed fit linen-blend shirt and matching shorts. Perfect for warm weather and casual outings.",
    colors: ["cream", "light blue", "sage"],
    sizes: ["s", "m", "l", "xl"],
    images: [
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    ],
    isNew: true,
    isFeatured: true,
    rating: 4.7,
    reviewCount: 12,
    sku: "CO-LIN-003",
    tags: ["summer", "linen", "set"],
    material: "55% Linen, 45% Cotton",
    care: "Hand wash cold, lay flat to dry",
    weight: "0.5 kg",
    dimensions: "75 × 55 × 2 cm",
  },
  {
    id: 4,
    name: "Oversized Graphic T-Shirt",
    category: "shirts",
    price: 34.99,
    salePrice: 29.99,
    description:
      "A contemporary oversized t-shirt featuring unique graphic prints. Made from soft cotton jersey for ultimate comfort.",
    colors: ["white", "black", "grey"],
    sizes: ["s", "m", "l", "xl"],
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    ],
    isNew: false,
    isFeatured: false,
    rating: 4.2,
    reviewCount: 31,
    sku: "SH-TEE-004",
    tags: ["casual", "graphic", "oversized"],
    material: "100% Cotton",
    care: "Machine wash cold, tumble dry low",
    weight: "0.2 kg",
    dimensions: "75 × 60 × 1 cm",
  },
  {
    id: 5,
    name: "Relaxed Fit Cargo Pants",
    category: "pants",
    price: 69.99,
    salePrice: null,
    description:
      "Versatile cargo pants with a relaxed fit and multiple pockets. Made from durable cotton twill for everyday wear.",
    colors: ["khaki", "black", "olive"],
    sizes: ["s", "m", "l", "xl"],
    images: [
      "https://images.unsplash.com/photo-1517438476312-10d79c077509?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517438322307-e67111335449?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584865288642-42078afe6942?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    ],
    isNew: false,
    isFeatured: false,
    rating: 4.4,
    reviewCount: 16,
    sku: "PT-CRG-005",
    tags: ["casual", "utility", "pockets"],
    material: "100% Cotton Twill",
    care: "Machine wash cold, tumble dry low",
    weight: "0.5 kg",
    dimensions: "105 × 40 × 1 cm",
  },
  {
    id: 6,
    name: "Knit Sweater & Pants Set",
    category: "coords",
    price: 99.99,
    salePrice: 79.99,
    description:
      "A luxurious coordinated set featuring a soft knit sweater and matching pants. Perfect for lounging in style and comfort.",
    colors: ["cream", "grey", "black"],
    sizes: ["xs", "s", "m", "l", "xl"],
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1550639525-c97d455acf70?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    ],
    isNew: false,
    isFeatured: true,
    rating: 4.8,
    reviewCount: 22,
    sku: "CO-KNT-006",
    tags: ["lounge", "knit", "set"],
    material: "70% Cotton, 30% Polyester",
    care: "Hand wash cold, lay flat to dry",
    weight: "0.7 kg",
    dimensions: "80 × 60 × 3 cm",
  },
  {
    id: 7,
    name: "Denim Overshirt",
    category: "shirts",
    price: 79.99,
    salePrice: null,
    description:
      "A versatile denim overshirt that can be worn as a light jacket or layered shirt. Features a relaxed fit and classic details.",
    colors: ["blue", "black", "light wash"],
    sizes: ["s", "m", "l", "xl"],
    images: [
      "https://images.unsplash.com/photo-1588359348347-9bc6cbbb689e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    ],
    isNew: true,
    isFeatured: true,
    rating: 4.6,
    reviewCount: 14,
    sku: "SH-DNM-007",
    tags: ["denim", "overshirt", "layering"],
    material: "100% Cotton Denim",
    care: "Machine wash cold, line dry",
    weight: "0.6 kg",
    dimensions: "75 × 55 × 1 cm",
  },
  {
    id: 8,
    name: "Tapered Jogger Pants",
    category: "pants",
    price: 54.99,
    salePrice: null,
    description:
      "Comfortable jogger pants with a tapered fit and elastic waistband. Perfect for casual wear or light workouts.",
    colors: ["grey", "black", "navy"],
    sizes: ["s", "m", "l", "xl"],
    images: [
      "https://images.unsplash.com/photo-1580906853203-f82f3b4b4136?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1580906822194-d2a9d5c5f4e8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1580906853149-f82f9a5d0499?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    ],
    isNew: false,
    isFeatured: false,
    rating: 4.5,
    reviewCount: 28,
    sku: "PT-JOG-008",
    tags: ["casual", "joggers", "comfort"],
    material: "95% Cotton, 5% Elastane",
    care: "Machine wash cold, tumble dry low",
    weight: "0.4 kg",
    dimensions: "100 × 35 × 1 cm",
  },
  {
    id: 9,
    name: "Linen Shirt & Pants Combo",
    category: "coords",
    price: 119.99,
    salePrice: 99.99,
    description:
      "An elegant coordinated set featuring a relaxed linen shirt and matching pants. Perfect for summer events and beach vacations.",
    colors: ["white", "beige", "light blue"],
    sizes: ["s", "m", "l", "xl"],
    images: [
      "https://images.unsplash.com/photo-1604695573706-53a96ac5249f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1622519407650-3df9883f76a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1617113930975-f9c7243ae527?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    ],
    isNew: true,
    isFeatured: true,
    rating: 4.9,
    reviewCount: 11,
    sku: "CO-LIN-009",
    tags: ["linen", "summer", "set"],
    material: "100% Linen",
    care: "Hand wash cold, lay flat to dry",
    weight: "0.6 kg",
    dimensions: "80 × 60 × 2 cm",
  },
  {
    id: 10,
    name: "Printed Resort Shirt",
    category: "shirts",
    price: 44.99,
    salePrice: null,
    description:
      "A vibrant resort shirt featuring unique prints. Made from lightweight viscose fabric for a relaxed, vacation-ready look.",
    colors: ["multi", "blue", "green"],
    sizes: ["s", "m", "l", "xl"],
    images: [
      "https://images.unsplash.com/photo-1517191297489-48c463380e8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560769596-1e86ba0a5b9c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    ],
    isNew: true,
    isFeatured: false,
    rating: 4.3,
    reviewCount: 19,
    sku: "SH-PRT-010",
    tags: ["resort", "printed", "summer"],
    material: "100% Viscose",
    care: "Hand wash cold, hang to dry",
    weight: "0.2 kg",
    dimensions: "75 × 55 × 1 cm",
  },
  {
    id: 11,
    name: "Wide Leg Trousers",
    category: "pants",
    price: 64.99,
    salePrice: null,
    description:
      "Sophisticated wide leg trousers with a high waist and flowing silhouette. Perfect for creating an elegant, contemporary look.",
    colors: ["black", "cream", "navy"],
    sizes: ["xs", "s", "m", "l", "xl"],
    images: [
      "https://images.unsplash.com/photo-1551854838-212c9a5f7d12?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1548864789-839a25b82468?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551489186-cf8726f514f8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    ],
    isNew: false,
    isFeatured: true,
    rating: 4.7,
    reviewCount: 15,
    sku: "PT-WDL-011",
    tags: ["formal", "wide leg", "elegant"],
    material: "65% Polyester, 35% Viscose",
    care: "Dry clean only",
    weight: "0.4 kg",
    dimensions: "105 × 45 × 1 cm",
  },
  {
    id: 12,
    name: "Striped Shirt & Shorts Set",
    category: "coords",
    price: 84.99,
    salePrice: 69.99,
    description:
      "A casual coordinated set featuring a striped shirt and matching shorts. Perfect for a cohesive summer look.",
    colors: ["blue/white", "black/white", "green/white"],
    sizes: ["s", "m", "l", "xl"],
    images: [
      "https://images.unsplash.com/photo-1523381294911-8d3cead13475?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515664069236-68a74c369d97?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1550246140-5119ae4790b8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    ],
    isNew: true,
    isFeatured: false,
    rating: 4.4,
    reviewCount: 9,
    sku: "CO-STR-012",
    tags: ["striped", "summer", "set"],
    material: "100% Cotton",
    care: "Machine wash cold, tumble dry low",
    weight: "0.4 kg",
    dimensions: "75 × 50 × 2 cm",
  },
]

// Sample reviews data
const reviews = [
  {
    id: 1,
    productId: 1,
    name: "Michael Johnson",
    date: "May 15, 2025",
    rating: 5,
    title: "Perfect fit and great quality",
    content:
      "This shirt exceeded my expectations. The fabric is soft yet durable, and the fit is exactly as described. I've already worn it several times and received many compliments.",
  },
  {
    id: 2,
    productId: 1,
    name: "Sarah Williams",
    date: "April 28, 2025",
    rating: 4,
    title: "Great shirt, slightly long sleeves",
    content:
      "I love the quality and style of this shirt. The only reason I'm giving 4 stars instead of 5 is that the sleeves are a bit longer than expected. Otherwise, it's perfect!",
  },
  {
    id: 3,
    productId: 2,
    name: "David Chen",
    date: "May 3, 2025",
    rating: 5,
    title: "Best chinos I've owned",
    content:
      "These pants are amazing! The stretch fabric makes them incredibly comfortable, and they look great for both casual and more dressed-up occasions. Will definitely buy more colors.",
  },
  {
    id: 4,
    productId: 3,
    name: "Emma Rodriguez",
    date: "May 10, 2025",
    rating: 5,
    title: "Perfect summer set",
    content:
      "This linen set is exactly what I needed for my vacation. The material is lightweight and breathable, and the fit is relaxed but still flattering. Highly recommend!",
  },
  {
    id: 5,
    productId: 4,
    name: "James Wilson",
    date: "April 22, 2025",
    rating: 3,
    title: "Cool design but runs small",
    content:
      "I love the graphic design on this shirt, but unfortunately it runs smaller than expected. I would recommend sizing up if you're between sizes.",
  },
]

// Sample cart data (will be managed via localStorage)
let cart = []

// Initialize cart from localStorage if available
function initCart() {
  const savedCart = localStorage.getItem("cart")
  if (savedCart) {
    cart = JSON.parse(savedCart)
    updateCartCount()
  }
}

// Update cart count in the header
function updateCartCount() {
  const cartCountElements = document.querySelectorAll(".cart-count")
  cartCountElements.forEach((element) => {
    element.textContent = cart.reduce((total, item) => total + item.quantity, 0)
  })
}

// Save cart to localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart))
  updateCartCount()
}

// Add item to cart
function addToCart(productId, quantity, size, color) {
  const product = products.find((p) => p.id === productId)
  if (!product) return

  // Check if the product with the same options already exists in the cart
  const existingItemIndex = cart.findIndex(
    (item) => item.id === productId && item.size === size && item.color === color,
  )

  if (existingItemIndex !== -1) {
    // Update quantity if the item already exists
    cart[existingItemIndex].quantity += quantity
  } else {
    // Add new item to cart
    cart.push({
      id: productId,
      name: product.name,
      price: product.salePrice || product.price,
      image: product.images[0],
      quantity: quantity,
      size: size,
      color: color,
    })
  }

  saveCart()

  // Show confirmation message
  alert(`${product.name} added to cart!`)
}

// Remove item from cart
function removeFromCart(index) {
  cart.splice(index, 1)
  saveCart()
  renderCart()
}

// Update item quantity in cart
function updateCartItemQuantity(index, quantity) {
  if (quantity < 1) quantity = 1
  if (quantity > 10) quantity = 10

  cart[index].quantity = quantity
  saveCart()
  renderCart()
}

// Calculate cart totals
function calculateCartTotals() {
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)
  const shipping = subtotal > 100 ? 0 : 10
  const total = subtotal + shipping

  return { subtotal, shipping, total }
}

// DOM Ready function
document.addEventListener("DOMContentLoaded", () => {
  // Initialize cart
  initCart()

  // Mobile menu toggle
  const mobileMenu = document.getElementById("mobile-menu")
  const navMenu = document.querySelector(".nav-menu")

  if (mobileMenu) {
    mobileMenu.addEventListener("click", () => {
      mobileMenu.classList.toggle("active")
      navMenu.classList.toggle("active")
    })
  }

  // Page-specific initialization
  const currentPage = window.location.pathname.split("/").pop()

  if (currentPage === "" || currentPage === "index.html") {
    // Home page
    initHomePage()
  } else if (currentPage === "products.html") {
    // Products page
    initProductsPage()
  } else if (currentPage === "product-details.html") {
    // Product details page
    initProductDetailsPage()
  } else if (currentPage === "cart.html") {
    // Cart page
    renderCart()
  } else if (currentPage === "login.html") {
    // Login/Register page
    initAuthPage()
  }
})

// Initialize Home Page
function initHomePage() {
  // Render featured products
  const featuredCarousel = document.getElementById("featured-carousel")
  if (featuredCarousel) {
    const featuredProducts = products.filter((product) => product.isFeatured)
    featuredProducts.forEach((product) => {
      featuredCarousel.appendChild(createProductCard(product))
    })
  }

  // Render new arrivals
  const newArrivalsGrid = document.getElementById("new-arrivals-grid")
  if (newArrivalsGrid) {
    const newProducts = products.filter((product) => product.isNew).slice(0, 4)
    newProducts.forEach((product) => {
      newArrivalsGrid.appendChild(createProductCard(product))
    })
  }
}

// Initialize Products Page
function initProductsPage() {
  // Get query parameters
  const urlParams = new URLSearchParams(window.location.search)
  const categoryParam = urlParams.get("category")
  const saleParam = urlParams.get("sale")

  // Set page title based on category
  const categoryTitle = document.getElementById("category-title")
  if (categoryTitle) {
    if (categoryParam) {
      categoryTitle.textContent = categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1)
    } else if (saleParam) {
      categoryTitle.textContent = "Sale Items"
    } else {
      categoryTitle.textContent = "All Products"
    }
  }

  // Filter products based on URL parameters
  let filteredProducts = [...products]

  if (categoryParam) {
    filteredProducts = filteredProducts.filter((product) => product.category === categoryParam)
  }

  if (saleParam) {
    filteredProducts = filteredProducts.filter((product) => product.salePrice !== null)
  }

  // Render products
  renderProducts(filteredProducts)

  // Set up filter event listeners
  setupFilters(filteredProducts)

  // Set up sort event listener
  const sortSelect = document.getElementById("sort-select")
  if (sortSelect) {
    sortSelect.addEventListener("change", function () {
      sortProducts(filteredProducts, this.value)
    })
  }

  // Set up quick view modal
  setupQuickViewModal()
}

// Render products to grid
function renderProducts(productsToRender) {
  const productsGrid = document.getElementById("products-grid")
  if (!productsGrid) return

  // Clear existing products
  productsGrid.innerHTML = ""

  // Update product count
  const productCount = document.getElementById("product-count")
  if (productCount) {
    productCount.textContent = productsToRender.length
  }

  // Render products
  productsToRender.forEach((product) => {
    productsGrid.appendChild(createProductCard(product))
  })
}

// Create product card element
function createProductCard(product) {
  const card = document.createElement("div")
  card.className = "product-card"

  const priceDisplay = product.salePrice
    ? `<span class="sale-price">$${product.salePrice.toFixed(2)}</span> <span class="original-price">$${product.price.toFixed(2)}</span>`
    : `<span>$${product.price.toFixed(2)}</span>`

  card.innerHTML = `
        <div class="product-image">
            <img src="${product.images[0]}" alt="${product.name}">
            <div class="product-actions">
                <button class="action-btn quick-view" data-id="${product.id}">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="action-btn add-to-cart" data-id="${product.id}">
                    <i class="fas fa-shopping-bag"></i>
                </button>
            </div>
        </div>
        <div class="product-info">
            <div class="product-category">${product.category}</div>
            <h3 class="product-title">${product.name}</h3>
            <div class="product-price">${priceDisplay}</div>
        </div>
    `

  // Add event listeners
  card.querySelector(".quick-view").addEventListener("click", () => {
    openQuickViewModal(product.id)
  })

  card.querySelector(".add-to-cart").addEventListener("click", () => {
    addToCart(product.id, 1, product.sizes[0], product.colors[0])
  })

  return card
}

// Set up filters
function setupFilters(allProducts) {
  // Category filters
  const categoryCheckboxes = document.querySelectorAll('input[name="category"]')
  categoryCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      applyFilters(allProducts)
    })
  })

  // Size filters
  const sizeCheckboxes = document.querySelectorAll('input[name="size"]')
  sizeCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      applyFilters(allProducts)
    })
  })

  // Color filters
  const colorCheckboxes = document.querySelectorAll('input[name="color"]')
  colorCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      applyFilters(allProducts)
    })
  })

  // Price filter
  const priceRange = document.getElementById("price-range")
  const priceValue = document.getElementById("price-value")

  if (priceRange && priceValue) {
    priceRange.addEventListener("input", function () {
      priceValue.textContent = `$${this.value}`
      applyFilters(allProducts)
    })
  }

  // Clear filters button
  const clearFiltersBtn = document.getElementById("clear-filters")
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener("click", () => {
      // Reset all checkboxes
      document.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
        checkbox.checked = false
      })

      // Reset price range
      if (priceRange) {
        priceRange.value = priceRange.max
        priceValue.textContent = `$${priceRange.max}`
      }

      // Reapply filters (which will show all products)
      applyFilters(allProducts)
    })
  }
}

// Apply filters to products
function applyFilters(allProducts) {
  // Get selected categories
  const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(
    (input) => input.value,
  )

  // Get selected sizes
  const selectedSizes = Array.from(document.querySelectorAll('input[name="size"]:checked')).map((input) => input.value)

  // Get selected colors
  const selectedColors = Array.from(document.querySelectorAll('input[name="color"]:checked')).map(
    (input) => input.value,
  )

  // Get price range
  const maxPrice = document.getElementById("price-range")?.value || 200

  // Filter products
  let filteredProducts = [...allProducts]

  // Apply category filter
  if (selectedCategories.length > 0) {
    filteredProducts = filteredProducts.filter((product) => selectedCategories.includes(product.category))
  }

  // Apply size filter
  if (selectedSizes.length > 0) {
    filteredProducts = filteredProducts.filter((product) => product.sizes.some((size) => selectedSizes.includes(size)))
  }

  // Apply color filter
  if (selectedColors.length > 0) {
    filteredProducts = filteredProducts.filter((product) =>
      product.colors.some((color) => selectedColors.includes(color)),
    )
  }

  // Apply price filter
  filteredProducts = filteredProducts.filter((product) => (product.salePrice || product.price) <= maxPrice)

  // Apply current sort
  const sortSelect = document.getElementById("sort-select")
  if (sortSelect) {
    sortProducts(filteredProducts, sortSelect.value)
  } else {
    renderProducts(filteredProducts)
  }
}

// Sort products
function sortProducts(productsToSort, sortOption) {
  const sortedProducts = [...productsToSort]

  switch (sortOption) {
    case "price-low":
      sortedProducts.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price))
      break
    case "price-high":
      sortedProducts.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price))
      break
    case "newest":
      sortedProducts.sort((a, b) => b.isNew - a.isNew)
      break
    case "featured":
    default:
      sortedProducts.sort((a, b) => b.isFeatured - a.isFeatured)
      break
  }

  renderProducts(sortedProducts)
}

// Set up quick view modal
function setupQuickViewModal() {
  const modal = document.getElementById("quick-view-modal")
  const closeModal = document.querySelector(".close-modal")

  if (closeModal) {
    closeModal.addEventListener("click", () => {
      modal.style.display = "none"
    })
  }

  // Close modal when clicking outside of it
  window.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.style.display = "none"
    }
  })
}

// Open quick view modal
function openQuickViewModal(productId) {
  const product = products.find((p) => p.id === productId)
  if (!product) return

  const modal = document.getElementById("quick-view-modal")
  const modalImage = document.getElementById("modal-image")
  const modalTitle = document.getElementById("modal-title")
  const modalPrice = document.getElementById("modal-price")
  const modalDescription = document.getElementById("modal-description")
  const modalColors = document.getElementById("modal-colors")
  const viewDetailsLink = document.getElementById("view-details-link")
  const modalAddToCart = document.getElementById("modal-add-to-cart")

  // Set modal content
  modalImage.src = product.images[0]
  modalImage.alt = product.name
  modalTitle.textContent = product.name

  if (product.salePrice) {
    modalPrice.innerHTML = `<span class="sale-price">$${product.salePrice.toFixed(2)}</span> <span class="original-price">$${product.price.toFixed(2)}</span>`
  } else {
    modalPrice.textContent = `$${product.price.toFixed(2)}`
  }

  modalDescription.textContent = product.description

  // Set color options
  modalColors.innerHTML = ""
  product.colors.forEach((color) => {
    const colorOption = document.createElement("label")
    colorOption.className = "color-option"
    colorOption.innerHTML = `
            <input type="radio" name="modal-color" value="${color}">
            <span class="color-circle" style="background-color: ${color};"></span>
        `
    modalColors.appendChild(colorOption)
  })

  // Select first color by default
  const firstColorInput = modalColors.querySelector("input")
  if (firstColorInput) {
    firstColorInput.checked = true
  }

  // Set up size buttons
  const sizeButtons = document.querySelectorAll(".size-btn")
  sizeButtons.forEach((button) => {
    button.classList.remove("active")
    if (product.sizes.includes(button.dataset.size)) {
      button.style.display = "flex"
    } else {
      button.style.display = "none"
    }
  })

  // Select first available size by default
  const firstAvailableSize = document.querySelector(`.size-btn[data-size="${product.sizes[0]}"]`)
  if (firstAvailableSize) {
    firstAvailableSize.classList.add("active")
  }

  // Set up view details link
  viewDetailsLink.href = `product-details.html?id=${product.id}`

  // Set up add to cart button
  modalAddToCart.addEventListener("click", () => {
    const selectedSize = document.querySelector(".size-btn.active")?.dataset.size || product.sizes[0]
    const selectedColor = document.querySelector('input[name="modal-color"]:checked')?.value || product.colors[0]
    const quantity = Number.parseInt(document.getElementById("quantity").value) || 1

    addToCart(product.id, quantity, selectedSize, selectedColor)
    modal.style.display = "none"
  })

  // Set up quantity controls
  const decreaseBtn = document.getElementById("decrease-quantity")
  const increaseBtn = document.getElementById("increase-quantity")
  const quantityInput = document.getElementById("quantity")

  if (decreaseBtn && increaseBtn && quantityInput) {
    decreaseBtn.addEventListener("click", () => {
      const quantity = Number.parseInt(quantityInput.value) || 1
      if (quantity > 1) {
        quantityInput.value = quantity - 1
      }
    })

    increaseBtn.addEventListener("click", () => {
      const quantity = Number.parseInt(quantityInput.value) || 1
      if (quantity < 10) {
        quantityInput.value = quantity + 1
      }
    })
  }

  // Show the modal
  modal.style.display = "block"
}

// Initialize Product Details Page
function initProductDetailsPage() {
  // Get product ID from URL
  const urlParams = new URLSearchParams(window.location.search)
  const productId = Number.parseInt(urlParams.get("id"))

  if (!productId) {
    window.location.href = "products.html"
    return
  }

  const product = products.find((p) => p.id === productId)
  if (!product) {
    window.location.href = "products.html"
    return
  }

  // Set page title
  document.title = `${product.name} | ATTIRE`

  // Update breadcrumb
  const categoryLink = document.getElementById("category-link")
  const productName = document.getElementById("product-name")

  if (categoryLink) {
    categoryLink.textContent = product.category.charAt(0).toUpperCase() + product.category.slice(1)
    categoryLink.href = `products.html?category=${product.category}`
  }

  if (productName) {
    productName.textContent = product.name
  }

  // Set product details
  const mainImage = document.getElementById("main-product-image")
  const thumbnailContainer = document.getElementById("thumbnail-container")
  const productTitle = document.getElementById("product-title")
  const productPrice = document.getElementById("product-price")
  const productRating = document.getElementById("product-rating")
  const reviewCount = document.getElementById("review-count")
  const productDescription = document.getElementById("product-description")
  const fullDescription = document.getElementById("full-description")
  const productSku = document.getElementById("product-sku")
  const productCategory = document.getElementById("product-category")
  const productTags = document.getElementById("product-tags")
  const colorOptions = document.getElementById("color-options")
  const productWeight = document.getElementById("product-weight")
  const productDimensions = document.getElementById("product-dimensions")
  const productMaterial = document.getElementById("product-material")
  const productCare = document.getElementById("product-care")
  const tabReviewCount = document.getElementById("tab-review-count")
  const totalReviews = document.getElementById("total-reviews")
  const averageRating = document.getElementById("average-rating")
  const reviewsList = document.getElementById("reviews-list")

  // Set main image
  if (mainImage) {
    mainImage.src = product.images[0]
    mainImage.alt = product.name
  }

  // Set thumbnails
  if (thumbnailContainer) {
    thumbnailContainer.innerHTML = ""
    product.images.forEach((image, index) => {
      const thumbnail = document.createElement("div")
      thumbnail.className = `thumbnail ${index === 0 ? "active" : ""}`
      thumbnail.innerHTML = `<img src="${image}" alt="${product.name} - Image ${index + 1}">`

      thumbnail.addEventListener("click", () => {
        // Update main image
        mainImage.src = image

        // Update active thumbnail
        document.querySelectorAll(".thumbnail").forEach((thumb) => thumb.classList.remove("active"))
        thumbnail.classList.add("active")
      })

      thumbnailContainer.appendChild(thumbnail)
    })
  }

  // Set product info
  if (productTitle) productTitle.textContent = product.name

  if (productPrice) {
    if (product.salePrice) {
      productPrice.innerHTML = `<span class="sale-price">$${product.salePrice.toFixed(2)}</span> <span class="original-price">$${product.price.toFixed(2)}</span>`
    } else {
      productPrice.textContent = `$${product.price.toFixed(2)}`
    }
  }

  if (productRating) {
    productRating.innerHTML = generateStarRating(product.rating)
  }

  if (reviewCount) {
    reviewCount.textContent = `(${product.reviewCount} reviews)`
  }

  if (productDescription) {
    productDescription.textContent = product.description
  }

  if (fullDescription) {
    fullDescription.textContent = product.description
  }

  if (productSku) productSku.textContent = product.sku
  if (productCategory) productCategory.textContent = product.category
  if (productTags) productTags.textContent = product.tags.join(", ")
  if (productWeight) productWeight.textContent = product.weight
  if (productDimensions) productDimensions.textContent = product.dimensions
  if (productMaterial) productMaterial.textContent = product.material
  if (productCare) productCare.textContent = product.care

  if (tabReviewCount) tabReviewCount.textContent = `(${product.reviewCount})`
  if (totalReviews) totalReviews.textContent = product.reviewCount
  if (averageRating) averageRating.textContent = product.rating.toFixed(1)

  // Set color options
  if (colorOptions) {
    colorOptions.innerHTML = ""
    product.colors.forEach((color) => {
      const colorOption = document.createElement("label")
      colorOption.className = "color-option"
      colorOption.innerHTML = `
                <input type="radio" name="product-color" value="${color}">
                <span class="color-circle" style="background-color: ${color};"></span>
            `
      colorOptions.appendChild(colorOption)
    })

    // Select first color by default
    const firstColorInput = colorOptions.querySelector("input")
    if (firstColorInput) {
      firstColorInput.checked = true
    }
  }

  // Set up size buttons
  const sizeButtons = document.querySelectorAll(".size-btn")
  sizeButtons.forEach((button) => {
    button.classList.remove("active")
    if (product.sizes.includes(button.dataset.size)) {
      button.style.display = "flex"

      button.addEventListener("click", () => {
        // Remove active class from all size buttons
        sizeButtons.forEach((btn) => btn.classList.remove("active"))
        // Add active class to clicked button
        button.classList.add("active")
      })
    } else {
      button.style.display = "none"
    }
  })

  // Select first available size by default
  const firstAvailableSize = document.querySelector(`.size-btn[data-size="${product.sizes[0]}"]`)
  if (firstAvailableSize) {
    firstAvailableSize.classList.add("active")
  }

  // Set up quantity controls
  const decreaseBtn = document.getElementById("decrease-quantity")
  const increaseBtn = document.getElementById("increase-quantity")
  const quantityInput = document.getElementById("quantity")

  if (decreaseBtn && increaseBtn && quantityInput) {
    decreaseBtn.addEventListener("click", () => {
      const quantity = Number.parseInt(quantityInput.value) || 1
      if (quantity > 1) {
        quantityInput.value = quantity - 1
      }
    })

    increaseBtn.addEventListener("click", () => {
      const quantity = Number.parseInt(quantityInput.value) || 1
      if (quantity < 10) {
        quantityInput.value = quantity + 1
      }
    })
  }

  // Set up add to cart button
  const addToCartBtn = document.getElementById("add-to-cart")
  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", () => {
      const selectedSize = document.querySelector(".size-btn.active")?.dataset.size || product.sizes[0]
      const selectedColor = document.querySelector('input[name="product-color"]:checked')?.value || product.colors[0]
      const quantity = Number.parseInt(document.getElementById("quantity").value) || 1

      addToCart(product.id, quantity, selectedSize, selectedColor)
    })
  }

  // Load reviews
  if (reviewsList) {
    const productReviews = reviews.filter((review) => review.productId === product.id)

    if (productReviews.length > 0) {
      reviewsList.innerHTML = ""
      productReviews.forEach((review) => {
        const reviewElement = document.createElement("div")
        reviewElement.className = "review"
        reviewElement.innerHTML = `
                    <div class="review-header">
                        <div class="reviewer-name">${review.name}</div>
                        <div class="review-date">${review.date}</div>
                    </div>
                    <div class="stars">${generateStarRating(review.rating)}</div>
                    <h4 class="review-title">${review.title}</h4>
                    <p>${review.content}</p>
                `
        reviewsList.appendChild(reviewElement)
      })
    } else {
      reviewsList.innerHTML = "<p>No reviews yet. Be the first to review this product!</p>"
    }
  }

  // Set up review form
  const reviewForm = document.getElementById("review-form")
  if (reviewForm) {
    const ratingStars = document.querySelectorAll(".rating-select i")
    let selectedRating = 0

    // Set up star rating selection
    ratingStars.forEach((star) => {
      star.addEventListener("mouseover", () => {
        const rating = Number.parseInt(star.dataset.rating)
        updateStars(rating)
      })

      star.addEventListener("mouseout", () => {
        updateStars(selectedRating)
      })

      star.addEventListener("click", () => {
        selectedRating = Number.parseInt(star.dataset.rating)
        updateStars(selectedRating)
      })
    })

    function updateStars(rating) {
      ratingStars.forEach((star) => {
        const starRating = Number.parseInt(star.dataset.rating)
        if (starRating <= rating) {
          star.className = "fas fa-star"
        } else {
          star.className = "far fa-star"
        }
      })
    }

    // Handle form submission
    reviewForm.addEventListener("submit", (e) => {
      e.preventDefault()

      if (selectedRating === 0) {
        alert("Please select a rating")
        return
      }

      const reviewTitle = document.getElementById("review-title").value
      const reviewContent = document.getElementById("review-content").value
      const reviewerName = document.getElementById("reviewer-name").value
      const reviewerEmail = document.getElementById("reviewer-email").value

      // In a real application, this would be sent to a server
      alert("Thank you for your review! It will be published after moderation.")

      // Reset form
      reviewForm.reset()
      selectedRating = 0
      updateStars(0)
    })
  }

  // Set up tabs
  const tabButtons = document.querySelectorAll(".tab-btn")
  const tabPanes = document.querySelectorAll(".tab-pane")

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Remove active class from all buttons and panes
      tabButtons.forEach((btn) => btn.classList.remove("active"))
      tabPanes.forEach((pane) => pane.classList.remove("active"))

      // Add active class to clicked button and corresponding pane
      button.classList.add("active")
      document.getElementById(button.dataset.tab).classList.add("active")
    })
  })

  // Load related products
  const relatedProductsContainer = document.getElementById("related-products")
  if (relatedProductsContainer) {
    // Get products in the same category
    const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

    relatedProducts.forEach((relatedProduct) => {
      relatedProductsContainer.appendChild(createProductCard(relatedProduct))
    })
  }
}

// Generate star rating HTML
function generateStarRating(rating) {
  const fullStars = Math.floor(rating)
  const halfStar = rating % 1 >= 0.5
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0)

  let starsHTML = ""

  // Add full stars
  for (let i = 0; i < fullStars; i++) {
    starsHTML += '<i class="fas fa-star"></i>'
  }

  // Add half star if needed
  if (halfStar) {
    starsHTML += '<i class="fas fa-star-half-alt"></i>'
  }

  // Add empty stars
  for (let i = 0; i < emptyStars; i++) {
    starsHTML += '<i class="far fa-star"></i>'
  }

  return starsHTML
}

// Initialize Auth Page
function initAuthPage() {
  const authTabs = document.querySelectorAll(".auth-tab")
  const authForms = document.querySelectorAll(".auth-form")

  authTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      // Remove active class from all tabs and forms
      authTabs.forEach((t) => t.classList.remove("active"))
      authForms.forEach((f) => f.classList.remove("active"))

      // Add active class to clicked tab and corresponding form
      tab.classList.add("active")
      document.getElementById(`${tab.dataset.tab}-form`).classList.add("active")
    })
  })
}

// Render Cart Page
function renderCart() {
  const emptyCart = document.getElementById("empty-cart")
  const cartContent = document.getElementById("cart-content")
  const cartItemsContainer = document.getElementById("cart-items-container")
  const cartSubtotal = document.getElementById("cart-subtotal")
  const cartShipping = document.getElementById("cart-shipping")
  const cartTotal = document.getElementById("cart-total")

  if (!emptyCart || !cartContent || !cartItemsContainer) return

  if (cart.length === 0) {
    emptyCart.style.display = "block"
    cartContent.style.display = "none"
    return
  }

  emptyCart.style.display = "none"
  cartContent.style.display = "flex"

  // Clear cart items
  cartItemsContainer.innerHTML = ""

  // Add cart items
  cart.forEach((item, index) => {
    const cartItem = document.createElement("tr")
    cartItem.innerHTML = `
            <td data-label="Product">
                <div class="cart-product">
                    <div class="cart-product-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-product-info">
                        <h3>${item.name}</h3>
                        <div class="cart-product-meta">
                            <span>Size: ${item.size.toUpperCase()}</span> | 
                            <span>Color: ${item.color}</span>
                        </div>
                    </div>
                </div>
            </td>
            <td data-label="Price">$${item.price.toFixed(2)}</td>
            <td data-label="Quantity">
                <div class="cart-quantity">
                    <button class="quantity-btn decrease" data-index="${index}">-</button>
                    <input type="number" value="${item.quantity}" min="1" max="10" data-index="${index}">
                    <button class="quantity-btn increase" data-index="${index}">+</button>
                </div>
            </td>
            <td data-label="Subtotal">$${(item.price * item.quantity).toFixed(2)}</td>
            <td>
                <button class="remove-btn" data-index="${index}">
                    <i class="fas fa-times"></i>
                </button>
            </td>
        `

    cartItemsContainer.appendChild(cartItem)
  })

  // Add event listeners to quantity buttons and remove buttons
  document.querySelectorAll(".decrease").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number.parseInt(button.dataset.index)
      if (cart[index].quantity > 1) {
        updateCartItemQuantity(index, cart[index].quantity - 1)
      }
    })
  })

  document.querySelectorAll(".increase").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number.parseInt(button.dataset.index)
      if (cart[index].quantity < 10) {
        updateCartItemQuantity(index, cart[index].quantity + 1)
      }
    })
  })

  document.querySelectorAll(".cart-quantity input").forEach((input) => {
    input.addEventListener("change", () => {
      const index = Number.parseInt(input.dataset.index)
      let quantity = Number.parseInt(input.value)

      if (isNaN(quantity) || quantity < 1) quantity = 1
      if (quantity > 10) quantity = 10

      updateCartItemQuantity(index, quantity)
    })
  })

  document.querySelectorAll(".remove-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number.parseInt(button.dataset.index)
      removeFromCart(index)
    })
  })

  // Update cart totals
  const totals = calculateCartTotals()

  if (cartSubtotal) cartSubtotal.textContent = `$${totals.subtotal.toFixed(2)}`
  if (cartShipping) cartShipping.textContent = totals.shipping > 0 ? `$${totals.shipping.toFixed(2)}` : "Free"
  if (cartTotal) cartTotal.textContent = `$${totals.total.toFixed(2)}`

  // Set up update cart button
  const updateCartBtn = document.getElementById("update-cart")
  if (updateCartBtn) {
    updateCartBtn.addEventListener("click", () => {
      renderCart()
      alert("Cart updated!")
    })
  }

  // Load suggested products
  const suggestedProductsContainer = document.getElementById("suggested-products")
  if (suggestedProductsContainer) {
    // Get random products
    const suggestedProducts = [...products].sort(() => 0.5 - Math.random()).slice(0, 4)

    suggestedProductsContainer.innerHTML = ""
    suggestedProducts.forEach((product) => {
      suggestedProductsContainer.appendChild(createProductCard(product))
    })
  }
}
