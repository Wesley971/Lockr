-- DropForeignKey
ALTER TABLE `SharedDoc` DROP FOREIGN KEY `SharedDoc_docId_fkey`;

-- DropForeignKey
ALTER TABLE `SharedDoc` DROP FOREIGN KEY `SharedDoc_receiverId_fkey`;

-- DropTable
DROP TABLE `SharedDoc`;

-- DropForeignKey
ALTER TABLE `AccessRequest` DROP FOREIGN KEY `AccessRequest_requesterId_fkey`;

-- DropForeignKey
ALTER TABLE `AccessRequest` DROP FOREIGN KEY `AccessRequest_respondedId_fkey`;

-- DropTable
DROP TABLE `AccessRequest`;

-- AlterTable
ALTER TABLE `ActivityLog` MODIFY `actionType` ENUM('createDoc', 'deleteDoc', 'createGroup', 'addDocInGroup', 'deleteDocInGroup', 'addUserInGroup', 'removeUserInGroup') NOT NULL;
