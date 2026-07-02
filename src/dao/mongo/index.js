import MongoDao from './MongoDao.js';
import User from '../../models/User.js';
import Pet from '../../models/Pet.js';
import Adoption from '../../models/Adoption.js';

export const usersDao      = new MongoDao(User);
export const petsDao       = new MongoDao(Pet);
export const adoptionsDao  = new MongoDao(Adoption);
