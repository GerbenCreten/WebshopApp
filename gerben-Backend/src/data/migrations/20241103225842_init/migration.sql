-- CreateTable
CREATE TABLE `user` (
    `userID` INTEGER UNSIGNED NOT NULL AUTO_INCREMENT,
    `role` VARCHAR(191) NOT NULL DEFAULT 'user',
    `firstName` VARCHAR(255) NOT NULL,
    `lastName` VARCHAR(255) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `huisnummer` INTEGER UNSIGNED NOT NULL,
    `straat` VARCHAR(255) NOT NULL,
    `postcode` VARCHAR(255) NOT NULL,
    `stad` VARCHAR(255) NOT NULL,
    `land` VARCHAR(255) NOT NULL,

    PRIMARY KEY (`userID`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `order` (
    `orderID` INTEGER UNSIGNED NOT NULL AUTO_INCREMENT,
    `status` VARCHAR(255) NOT NULL,
    `trackAndTraceCode` VARCHAR(255) NOT NULL,
    `userID` INTEGER UNSIGNED NOT NULL,

    PRIMARY KEY (`orderID`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `order_product` (
    `orderID` INTEGER UNSIGNED NOT NULL,
    `productID` INTEGER UNSIGNED NOT NULL,

    PRIMARY KEY (`orderID`, `productID`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `product` (
    `productID` INTEGER UNSIGNED NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(255) NOT NULL,
    `description` VARCHAR(255) NOT NULL,
    `price` FLOAT NOT NULL,
    `imgUrl` VARCHAR(255) NOT NULL,
    `categoryID` INTEGER UNSIGNED NOT NULL,
    `sellerID` INTEGER UNSIGNED NOT NULL,

    PRIMARY KEY (`productID`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `category` (
    `categoryID` INTEGER UNSIGNED NOT NULL AUTO_INCREMENT,
    `categoryName` VARCHAR(255) NOT NULL,
    `description` VARCHAR(255) NOT NULL,
    `imgUrl` VARCHAR(255) NOT NULL,
    `categoryDescription` VARCHAR(255) NOT NULL,

    PRIMARY KEY (`categoryID`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `order` ADD CONSTRAINT `order_userID_fkey` FOREIGN KEY (`userID`) REFERENCES `user`(`userID`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `order_product` ADD CONSTRAINT `order_product_orderID_fkey` FOREIGN KEY (`orderID`) REFERENCES `order`(`orderID`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `order_product` ADD CONSTRAINT `order_product_productID_fkey` FOREIGN KEY (`productID`) REFERENCES `product`(`productID`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `product` ADD CONSTRAINT `product_categoryID_fkey` FOREIGN KEY (`categoryID`) REFERENCES `category`(`categoryID`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `product` ADD CONSTRAINT `product_sellerID_fkey` FOREIGN KEY (`sellerID`) REFERENCES `user`(`userID`) ON DELETE RESTRICT ON UPDATE CASCADE;
