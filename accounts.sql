-- 1. Create the database
create database if not exists bank_db;

-- 2. Select the database
use bank_db;

-- 3. Create the accounts table
create table if not exists accounts (
    id int primary key auto_increment,
    holderName varchar(30) not null,
    balance decimal(12,2) not null,
    branch varchar(50)
);

-- 4. CREATE: insert accounts
insert into accounts (holderName, balance, branch) values
('Rahul Sharma', 25000.00, 'Virar'),
('Priya Patil', 48000.00, 'Mumbai'),
('Amit Verma', 15500.00, 'Thane');

-- 5. READ: all accounts
select * from accounts;

-- 6. READ: one account by id
select * from accounts where id = 1;

-- 7. UPDATE: change the balance of account 1
update accounts set balance = 30000.00 where id = 1;

-- 8. DELETE: remove account 3
delete from accounts where id = 3;

-- 9. READ: check the result
select * from accounts;
