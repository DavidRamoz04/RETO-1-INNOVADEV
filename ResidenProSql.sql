-- ================================================
-- DATABASE: ResidentPro
-- Description: Complete schema aligned with evaluation criteria (INS-DOM-IA-01)
-- Author: ChatGPT (GPT-5)
-- ================================================

CREATE DATABASE ResidentPro;
GO

USE ResidentPro;
GO

-- ================================================
-- TABLE: Roles
-- ================================================
CREATE TABLE Roles (
    Id UNIQUEIDENTIFIER NOT NULL PRIMARY KEY DEFAULT NEWID(),
    Name NVARCHAR(50) NOT NULL UNIQUE
);
GO

-- ================================================
-- TABLE: Users
-- ================================================
CREATE TABLE Users (
    Id UNIQUEIDENTIFIER NOT NULL PRIMARY KEY DEFAULT NEWID(),
    FullName NVARCHAR(150) NOT NULL,
    Email NVARCHAR(150) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(MAX) NOT NULL,
    RoleId UNIQUEIDENTIFIER NOT NULL,
    Apartment NVARCHAR(50) NULL,
    Tower NVARCHAR(50) NULL,
    IsActive BIT NOT NULL DEFAULT 1,
    CreatedAt DATETIME NOT NULL DEFAULT GETDATE(),

    CONSTRAINT FK_Users_Role FOREIGN KEY (RoleId)
        REFERENCES Roles(Id)
        ON DELETE NO ACTION
);
GO

-- ================================================
-- TABLE: Announcements
-- ================================================
CREATE TABLE Announcements (
    Id UNIQUEIDENTIFIER NOT NULL PRIMARY KEY DEFAULT NEWID(),
    Title NVARCHAR(200) NOT NULL,
    Content NVARCHAR(MAX) NOT NULL,
    PublishedAt DATETIME NOT NULL DEFAULT GETDATE(),
    PublishedById UNIQUEIDENTIFIER NOT NULL,
    ModifiedAt DATETIME NULL,
    ModifiedById UNIQUEIDENTIFIER NULL,
    VisibleUntil DATETIME NULL,
    TargetType NVARCHAR(50) NOT NULL DEFAULT 'All',   -- 'All', 'ByTower', 'ByApartment'
    TargetTower NVARCHAR(50) NULL,
    TargetApartment NVARCHAR(50) NULL,
    IsActive BIT NOT NULL DEFAULT 1,

    CONSTRAINT FK_Announcements_PublishedBy FOREIGN KEY (PublishedById)
        REFERENCES Users(Id)
        ON DELETE NO ACTION,

    CONSTRAINT FK_Announcements_ModifiedBy FOREIGN KEY (ModifiedById)
        REFERENCES Users(Id)
        ON DELETE NO ACTION
);
GO

-- ================================================
-- TABLE: ReadConfirmations
-- ================================================
CREATE TABLE ReadConfirmations (
    Id UNIQUEIDENTIFIER NOT NULL PRIMARY KEY DEFAULT NEWID(),
    AnnouncementId UNIQUEIDENTIFIER NOT NULL,
    UserId UNIQUEIDENTIFIER NOT NULL,
    ReadAt DATETIME NOT NULL DEFAULT GETDATE(),

    CONSTRAINT FK_ReadConfirmations_Announcement FOREIGN KEY (AnnouncementId)
        REFERENCES Announcements(Id)
        ON DELETE CASCADE,  -- Safe cascade (if announcement is deleted, remove confirmations)

    CONSTRAINT FK_ReadConfirmations_User FOREIGN KEY (UserId)
        REFERENCES Users(Id)
        ON DELETE NO ACTION  -- Prevents multiple cascade paths
);
GO

-- ================================================
-- TABLE: Messages
-- ================================================
CREATE TABLE Messages (
    Id UNIQUEIDENTIFIER NOT NULL PRIMARY KEY DEFAULT NEWID(),
    SenderId UNIQUEIDENTIFIER NOT NULL,
    ReceiverId UNIQUEIDENTIFIER NOT NULL,
    Subject NVARCHAR(200) NOT NULL,
    Body NVARCHAR(MAX) NOT NULL,
    SentAt DATETIME NOT NULL DEFAULT GETDATE(),
    IsRead BIT NOT NULL DEFAULT 0,
    ReadAt DATETIME NULL,

    CONSTRAINT FK_Messages_Sender FOREIGN KEY (SenderId)
        REFERENCES Users(Id)
        ON DELETE NO ACTION,

    CONSTRAINT FK_Messages_Receiver FOREIGN KEY (ReceiverId)
        REFERENCES Users(Id)
        ON DELETE NO ACTION
);
GO

-- ================================================
-- TABLE: Files
-- ================================================
CREATE TABLE Files (
    Id UNIQUEIDENTIFIER NOT NULL PRIMARY KEY DEFAULT NEWID(),
    FileName NVARCHAR(200) NOT NULL,
    FileUrl NVARCHAR(MAX) NOT NULL,
    RelatedType NVARCHAR(50) NOT NULL,     -- 'Announcement' or 'Message'
    RelatedId UNIQUEIDENTIFIER NOT NULL,
    UploadedAt DATETIME NOT NULL DEFAULT GETDATE()
);
GO

-- ================================================
-- INDEXES
-- ================================================
CREATE INDEX IX_Users_Email ON Users(Email);
CREATE INDEX IX_Announcements_Title ON Announcements(Title);
CREATE INDEX IX_Announcements_PublishedAt ON Announcements(PublishedAt);
CREATE INDEX IX_Announcements_PublishedById ON Announcements(PublishedById);
CREATE INDEX IX_ReadConfirmations_AnnouncementId ON ReadConfirmations(AnnouncementId);
CREATE INDEX IX_ReadConfirmations_UserId ON ReadConfirmations(UserId);
CREATE INDEX IX_Messages_SenderId ON Messages(SenderId);
CREATE INDEX IX_Messages_ReceiverId ON Messages(ReceiverId);
GO

-- ================================================
-- DEFAULT SEED DATA
-- ================================================
INSERT INTO Roles (Name) VALUES ('Administrator'), ('Resident');

-- Example users (passwords should be hashed in production)
DECLARE @AdminRoleId UNIQUEIDENTIFIER = (SELECT Id FROM Roles WHERE Name = 'Administrator');
DECLARE @ResidentRoleId UNIQUEIDENTIFIER = (SELECT Id FROM Roles WHERE Name = 'Resident');

INSERT INTO Users (FullName, Email, PasswordHash, RoleId, Tower, Apartment)
VALUES 
('Admin User', 'admin@residentpro.com', 'HASHED_PASSWORD', @AdminRoleId, NULL, NULL),
('John Doe', 'john.doe@residentpro.com', 'HASHED_PASSWORD', @ResidentRoleId, 'T1', 'A101');
GO

