// Example query helpers (all parameterized)
export const queries = {
  createUser: `
    INSERT INTO users (email, hashed_password, full_name)
    VALUES (@email, @hashed_password, @full_name);
  `,
  getUserByEmail: `
    SELECT TOP 1 id, email, hashed_password FROM users WHERE email = @email;
  `,
  getUserById: `
    SELECT id, email, full_name FROM users WHERE id = @id;
  `
};
