class Database {
    constructor() {
      this.users = [];
    }
  
    findUserByEmail(email) {
      return this.users.find(user => user.email === email);
    }
  
    createUser(userData) {
      const user = {
        id: this.users.length + 1,
        ...userData,
        createdAt: new Date()
      };
      this.users.push(user);
      return user;
    }
  
    getAllUsers() {
      return this.users;
    }
  }
  

  const database = new Database();
  
  module.exports = database;