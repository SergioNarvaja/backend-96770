import { usersDao, petsDao, adoptionsDao } from '../dao/mongo/index.js';

export default class AdoptionService {

  async getAllAdoptions() {
    return adoptionsDao.getAll();
  }

  async getAdoptionById(id) {
    const adoption = await adoptionsDao.getById(id);
    if (!adoption) throw { status: 404, message: 'Adoption not found' };
    return adoption;
  }

  async createAdoption(userId, petId) {
    const user = await usersDao.getById(userId);
    if (!user) throw { status: 404, message: 'User not found' };

    const pet = await petsDao.getById(petId);
    if (!pet) throw { status: 404, message: 'Pet not found' };

    if (pet.adopted) throw { status: 400, message: 'Pet is already adopted' };

    const adoption = await adoptionsDao.save({ owner: userId, pet: petId });

    await petsDao.update(petId,  { adopted: true, owner: userId });
    await usersDao.update(userId, { $push: { pets: petId } });

    return adoption;
  }
}
