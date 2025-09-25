import { supabase } from '../config/database.js';
import bcrypt from 'bcryptjs';

export class User {
  static async create(userData) {
    const { fullName, email, password } = userData;
    
    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    const { data, error } = await supabase
      .from('users')
      .insert([
        {
          full_name: fullName,
          email: email.toLowerCase(),
          password: hashedPassword,
          created_at: new Date().toISOString()
        }
      ])
      .select()
      .single();
    
    if (error) {
      throw error;
    }
    
    return data;
  }
  
  static async findByEmail(email) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email.toLowerCase())
      .single();
    
    if (error && error.code !== 'PGRST116') {
      throw error;
    }
    
    return data;
  }
  
  static async findById(id) {
    const { data, error } = await supabase
      .from('users')
      .select('id, full_name, email, created_at')
      .eq('id', id)
      .single();
    
    if (error) {
      throw error;
    }
    
    return data;
  }
  
  static async comparePassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }
}