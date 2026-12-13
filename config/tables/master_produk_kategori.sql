CREATE TABLE `master_produk_kategori`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `nama` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 19 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of master_produk_kategori
-- ----------------------------
INSERT INTO `master_produk_kategori` VALUES (1, 'Buku');
INSERT INTO `master_produk_kategori` VALUES (2, 'Dapur');
INSERT INTO `master_produk_kategori` VALUES (3, 'Elektronik');
INSERT INTO `master_produk_kategori` VALUES (4, 'Fashion');
INSERT INTO `master_produk_kategori` VALUES (5, 'Film & Musik');
INSERT INTO `master_produk_kategori` VALUES (6, 'Gadget');
INSERT INTO `master_produk_kategori` VALUES (7, 'Perawatan');
INSERT INTO `master_produk_kategori` VALUES (8, 'Kesehatan');
INSERT INTO `master_produk_kategori` VALUES (9, 'Logam Mulia');
INSERT INTO `master_produk_kategori` VALUES (10, 'Mainan & Hobi');
INSERT INTO `master_produk_kategori` VALUES (11, 'Makanan & Minuman');
INSERT INTO `master_produk_kategori` VALUES (12, 'Office & Stationery');
INSERT INTO `master_produk_kategori` VALUES (13, 'Olahraga');
INSERT INTO `master_produk_kategori` VALUES (14, 'Otomotif');
INSERT INTO `master_produk_kategori` VALUES (15, 'Properti');
INSERT INTO `master_produk_kategori` VALUES (16, 'IQ Touch');
INSERT INTO `master_produk_kategori` VALUES (17, 'IQ Meet');
INSERT INTO `master_produk_kategori` VALUES (18, 'Q-nex');
