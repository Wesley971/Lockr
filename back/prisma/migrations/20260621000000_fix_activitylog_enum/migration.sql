ALTER TABLE `ActivityLog` MODIFY `actionType` ENUM('createDoc','deleteDoc','createGroup','addDocInGroup','deleteDocInGroup','addUserInGroup','removeUserInGroup') NOT NULL;
