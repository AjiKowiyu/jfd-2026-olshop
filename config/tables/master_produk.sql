CREATE TABLE `master_produk`  (
    `id` int NOT NULL AUTO_INCREMENT,
    `nama` varchar(250) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
    `kategori_id` int NOT NULL,
    `harga` decimal(10, 0) NOT NULL,
    `stok` int NOT NULL,
    `foto1` varchar(250) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
    `foto2` varchar(250) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL,
    `foto3` varchar(250) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL,
    `video` varchar(250) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL,
    `deskripsi` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL,
    `spesifikasi` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL,
    `info_penting` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL,
    `created_at` datetime NULL DEFAULT NULL,
    `created_by` int NULL DEFAULT NULL,
    `updated_at` datetime NULL DEFAULT NULL,
    `updated_by` int NULL DEFAULT NULL,
    `active` int NOT NULL DEFAULT 1,
    PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 11 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci ROW_FORMAT = Dynamic;

