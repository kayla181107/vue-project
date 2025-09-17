import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Product } from '@/types/Product'

export const useProductsStore = defineStore('products', () => {
  const products = ref<Product[]>([])
  const loaded = ref(false)

  async function fetchProducts() {
    await new Promise(r => setTimeout(r, 300))
    if (!loaded.value) {
      products.value = [
        { 
          id: 1, 
          name: 'Speedcat Puma', 
          price: 2500000, 
          image: '/products/speedcatpuma.jpg', 
          description: 'Sepatu klasik PUMA yang terinspirasi dari kecepatan di lintasan balap: Speedcat OG. Sepatu ini menonjol dibanding yang lain dengan bentuknya yang terinspirasi balap dan garis - garis.', 
          category: 'Sepatu' 
        },
        { 
          id: 2, 
          name: 'Backpack Merche', 
          price: 280000, 
          image: '/products/backpack.jpg', 
          description: 'Tas terlaris ini memadukan estetika ramping dengan fungsionalitas superior, dilengkapi banyak kompartemen untuk menjaga perlengkapan kerja Anda tetap rapi dan tali empuk untuk kenyamanan tak tertandingi.', 
          category: 'Tas' 
        },
        { 
          id: 3, 
          name: 'Headphones Baseus', 
          price: 350000, 
          image: '/products/headphones.jpg', 
          description: 'Baseus Bowie D05 adalah headphone nirkabel lipat yang menawarkan kualitas audio superior dengan fitur canggih, memberikan pengalaman mendengarkan yang mendalam dan kenyamanan maksimal.', 
          category: 'Handphone & Aksesoris' 
        },
        { 
          id: 4, 
          name: 'Iphone 16', 
          price: 16999000, 
          image: '/products/iphone16.jpg', 
          description: 'iPhone 16 Plus. Memperkenalkan Kontrol Kamera. Kamera Fusion 48 MP. Lima warna memikat. & chip A18.', 
          category: 'Handphone & Aksesoris' 
        },
        { 
          id: 5, 
          name: 'Sepatu Bola F50+ Firm Ground', 
          price: 3870000, 
          image: '/products/adidas1.jpg', 
          description: 'Sepatu bola super-ringan untuk gerakan secepat kilat, sebagian dibuat dari material daur ulang.', 
          category: 'Sepatu' 
        },
        { 
          id: 6, 
          name: 'Tas Ransel Classic Back-to-School Stripes', 
          price: 405000, 
          image: '/products/tas1.jpg', 
          description: 'Tas ransel adidas ini membuatmu tampil simpel. Strap berlapis busa membuatmu dapat membawa tas dengan nyaman, sedangkan saku selip di bagian samping dan saku beritsleting di bagian depan untuk menyimpan perlengkapan esensial dengan praktis.', 
          category: 'Tas' 
        },
        { 
          id: 7, 
          name: 'Sepatu Adizero Boston 12', 
          price: 3870000, 
          image: '/products/adidas2.jpg', 
          description: 'Sepatu untuk latihan bertempo cepat dengan teknologi beperforma tinggi. Sepatu Adizero Boston 12 didesain untuk lari jarak menengah hingga jarak jauh.', 
          category: 'Sepatu' 
        },
        { 
          id: 8, 
          name: 'CHAKO LAB Linlin Vacuum Thermos 1000ml - Pink', 
          price: 150000, 
          image: '/products/termos1.jpg', 
          description: 'Chako adalah tumbler stainless steel yang berfungsi untuk menjaga suhu minuman, baik panas maupun dingin, dengan pilihan desain dan warna yang menarik dan vibrant.', 
          category: 'Peralatan Rumah' 
        },
        { 
          id: 9, 
          name: 'Sepatu Ventela Public Low Navy Original', 
          price: 300000,
          image: '/products/vantela1.jpg', 
          description: 'Sepatu bola super-ringan untuk gerakan secepat kilat, sebagian dibuat dari material daur ulang.', 
          category: 'Sepatu' 
        },
        { 
          id: 10, 
          name: 'Sepatu Futsal Ortuseight Catalyst Legion V5 ', 
          price: 450000, 
          image: '/products/ortus1.jpg', 
          description: 'Sepatu bola super-ringan untuk gerakan secepat kilat, sebagian dibuat dari material daur ulang.', 
          category: 'Sepatu' 
        },
         { 
          id: 11, 
          name: 'Panci Set 4 IN 1 Anti Lengket ', 
          price: 150000, 
          image: '/products/panci1.jpg', 
          description: 'Kinerja Ekstra Non-lengket: dengan teknologi inti canggih dan dibangun dengan kualitas unggul, produk memiliki kinerja ultra-lengket dan bertahan lebih lama dibandingkan dengan peralatan masak tradisional.', 
          category: 'Peralatan Rumah' 
        },
         { 
          id: 12, 
          name: 'Panci Soup Rebus Kaca Tebal Glass Cooking Soup Pot Transparan', 
          price: 40000, 
          image: '/products/panci2.jpg', 
          description: 'Panci ini hadir dengan bahan kaca bening sehingga Anda dapat dengan jelas melihat isi masakan yang sedang Anda rebus. Biasanya digunakan untuk memasak sup, memasak air, membuat salad dan lainnya.', 
          category: 'Peralatan Rumah' 
        },
        { 
          id: 13, 
          name: 'Kotak Makan Set Bekal Lunch Box 1100ml', 
          price: 30000, 
          image: '/products/tempatmakan1.jpg', 
          description: 'Terdiri dari 3 grid yang disegel sehingga anti bocor.Tersedia wadah saus individu 100ml. Bahan PP yang aman, dapat digunakan untuk berbagai bahan, aman dihangatkan ke microwave.', 
          category: 'Peralatan Rumah' 
        },
        { 
          id: 14, 
          name: 'Kotak Bekal Makan 304 Stainless Lunch Box', 
          price: 50000, 
          image: '/products/tempatmakan2.jpg', 
          description: 'Kategori Produk: Kotak Makan Siang Kategori: kotak makan siang persegi  Tipe gaya: gaya sederhana  Bahan: baja tahan karat  Gaya: sederhana Bentuk: persegi.', 
          category: 'Peralatan Rumah' 
        },
        { 
          id: 15, 
          name: 'Hampers Mangkok Set Keramik', 
          price: 20000, 
          image: '/products/mangkok.jpg', 
          description: 'Ceramic Bowl Set ini merupakan perlengkapan makan dengan dengan nuansa jepang.Cocok untuk menambah kemewahan koleksi peralatan makan anda di rumah. ', 
          category: 'Peralatan Rumah' 
        },
       { 
          id: 16, 
          name: 'Kipas Angin Stand Fan Putar Kebisingan rendah', 
          price: 150000, 
          image: '/products/kipas.jpg', 
          description: 'Kipas Angin Berdiri,Stand Fan 2 in 1,Berdiri 5-blade 3 Mode super large ,Rendah Kebisingan,Kecepatan Pengaturan Tinggi，Kipas Meja/Kipas Berdiri/Kipas listrik/Kipas sirkulasi udara For untuk Rumah, Kantor, Asrama. ', 
          category: 'Elektronik' 
        },
        { 
          id: 17, 
          name: 'Simplus Blender 3-in-1/5-in-1 Serbaguna Penghalus Makanan ', 
          price: 150000, 
          image: '/products/blender.jpg', 
          description: 'Serbaguna 3-in-1 satu mesin untuk jus, mencacah, dan menghaluskan, menjaga supaya dapur tetap bersih.Motor tembaga murni yang kuat.', 
          category: 'Elektronik' 
        },
        { 
          id: 18, 
          name: 'Simplus Blender 3-in-1/5-in-1 Serbaguna Penghalus Makanan ', 
          price: 250000, 
          image: '/products/blender.jpg', 
          description: 'Serbaguna 3-in-1 satu mesin untuk jus, mencacah, dan menghaluskan, menjaga supaya dapur tetap bersih.Motor tembaga murni yang kuat.', 
          category: 'Elektronik' 
        },
        { 
          id: 19, 
          name: 'HAN RIVER Blender Chopper 2L Baja Tahan Karat Listrik', 
          price: 150000, 
          image: '/products/chopper.jpg', 
          description:' Kapasitas besar 2L untuk memenuhi kebutuhan seluruh keluarga, Dua mode cepat dan lambat untuk menggiling makanan lunak dan keras untuk memenuhi kebutuhan cincang yang berbeda, Daging cincang dalam enam detik, dilengkapi dengan mesin bertenaga 250W, kecepatan tinggi dan stabilitas.', 
          category: 'Elektronik' 
        },
        { 
          id: 20, 
          name: 'Gea Kulkas Side by side G2D-472 / G2D 472 / G2D472 INOX', 
          price: 5200000, 
          image: '/products/kulkas1.jpg', 
          description: 'Cooling System, Unit Dimensions (WxDxH)	900 x 590 x 1770 mm, Power Consumption	150 Watt, Power Source	220V / 1P, Capacity (liter)	472 liter.', 
          category: 'Elektronik' 
        },
        { 
          id: 21, 
          name: 'Sharp Kulkas 2 Pintu 187L SJ237NDAP/S/B', 
          price: 3000000, 
          image: '/products/kulkas2.jpg', 
          description: 'New Elegeant Design Floral Door, Low Wattage & Low Voltage, Kapasitas 187 Liter, Big Vegetable Box, 130 Watt Daya Listrik.', 
          category: 'Elektronik' 
        },
        { 
          id: 22, 
          name: 'AQUA Elektronik TV 32 inch AQT32K70M ', 
          price: 1400000, 
          image: '/products/tv1.jpg', 
          description: 'TV 32 inch dilengkapi Miracast, Resolusi HD dan USB Movie. AQUA Elektronik menghadirkan TV layar datar 32 inci dengan berbagai fitur berkualitas. Miracast mampu menyesuaikan pengaturan awal pada ponsel pintar ketika konten ditampilkan pada layar TV yang lebih lebar. Sementara fitur AVL menyesuaikan volume suara secara otomatis agar nyaman di telinga Anda.', 
          category: 'Elektronik' 
        },
        { 
          id: 23, 
          name: 'Xiaomi Google TV A 32  ', 
          price: 1600000, 
          image: '/products/tv2.jpg', 
          description: 'Nikmati pengalaman menonton yang menghanyutkan tanpa gangguan. Desain tanpa bezel memberikan rasio yang mulus antara bodi & layar, memastikan pengalaman menonton tanpa gangguan.', 
          category: 'Elektronik' 
        },
        { 
          id: 24, 
          name: 'Samsung Galaxy A16 8/128GB  ', 
          price: 2550000, 
          image: '/products/hp1.jpg', 
          description: 'pasti puas streaming-nya. tonton konten favorit dengan warna cerah dan detail yang nyata si layar 1,2 luas FHD+Super AMOLED berukuran 6.7 inci', 
          category: 'Handphone & Aksesoris' 
        },
        { 
          id: 25, 
          name: 'Simplus Blender 3-in-1/5-in-1 Serbaguna Penghalus Makanan ', 
          price: 150000, 
          image: '/products/blender.jpg', 
          description: 'Serbaguna 3-in-1 satu mesin untuk jus, mencacah, dan menghaluskan, menjaga supaya dapur tetap bersih.Motor tembaga murni yang kuat.', 
          category: 'Elektronik' 
        },
        { 
          id: 26, 
          name: 'Simplus Blender 3-in-1/5-in-1 Serbaguna Penghalus Makanan ', 
          price: 150000, 
          image: '/products/blender.jpg', 
          description: 'Serbaguna 3-in-1 satu mesin untuk jus, mencacah, dan menghaluskan, menjaga supaya dapur tetap bersih.Motor tembaga murni yang kuat.', 
          category: 'Elektronik' 
        },
        { 
          id: 27, 
          name: 'Simplus Blender 3-in-1/5-in-1 Serbaguna Penghalus Makanan ', 
          price: 150000, 
          image: '/products/blender.jpg', 
          description: 'Serbaguna 3-in-1 satu mesin untuk jus, mencacah, dan menghaluskan, menjaga supaya dapur tetap bersih.Motor tembaga murni yang kuat.', 
          category: 'Elektronik' 
        },
        { 
          id: 28, 
          name: 'Simplus Blender 3-in-1/5-in-1 Serbaguna Penghalus Makanan ', 
          price: 150000, 
          image: '/products/blender.jpg', 
          description: 'Serbaguna 3-in-1 satu mesin untuk jus, mencacah, dan menghaluskan, menjaga supaya dapur tetap bersih.Motor tembaga murni yang kuat.', 
          category: 'Elektronik' 
        },
        { 
          id: 29, 
          name: 'Simplus Blender 3-in-1/5-in-1 Serbaguna Penghalus Makanan ', 
          price: 150000, 
          image: '/products/blender.jpg', 
          description: 'Serbaguna 3-in-1 satu mesin untuk jus, mencacah, dan menghaluskan, menjaga supaya dapur tetap bersih.Motor tembaga murni yang kuat.', 
          category: 'Elektronik' 
        },
        { 
          id: 30, 
          name: 'Simplus Blender 3-in-1/5-in-1 Serbaguna Penghalus Makanan ', 
          price: 150000, 
          image: '/products/blender.jpg', 
          description: 'Serbaguna 3-in-1 satu mesin untuk jus, mencacah, dan menghaluskan, menjaga supaya dapur tetap bersih.Motor tembaga murni yang kuat.', 
          category: 'Elektronik' 
        },
      ]
      loaded.value = true
    }
  }

  function addProduct(p: Omit<Product, 'id'>) {
    const id = Date.now()
    products.value.push({ id, ...p })
  }

  function getById(id: number) {
    return products.value.find(p => p.id === id)
  }

  return { products, fetchProducts, addProduct, getById }
})
