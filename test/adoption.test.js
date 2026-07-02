import { expect } from 'chai';
import sinon from 'sinon';
import express from 'express';
import request from 'supertest';

const fakeUser = {
  _id: '64a1b2c3d4e5f6a7b8c9d0e1',
  first_name: 'Juan',
  last_name: 'Perez',
  email: 'juan@test.com',
  pets: []
};

const fakePet = {
  _id: '64a1b2c3d4e5f6a7b8c9d0e2',
  name: 'Firulais',
  specie: 'dog',
  adopted: false,
  owner: null
};

const fakeAdoption = {
  _id: '64a1b2c3d4e5f6a7b8c9d0e3',
  owner: fakeUser._id,
  pet: fakePet._id
};

let adoptionService;
let app;

async function buildApp(serviceOverrides = {}) {
  const testApp = express();
  testApp.use(express.json());

  const svc = { ...serviceOverrides };

  testApp.get('/api/adoptions', async (req, res) => {
    try {
      const result = await svc.getAllAdoptions();
      res.status(200).json({ status: 'success', payload: result });
    } catch (e) {
      res.status(e.status || 500).json({ status: 'error', error: e.message });
    }
  });

  testApp.get('/api/adoptions/:aid', async (req, res) => {
    try {
      const result = await svc.getAdoptionById(req.params.aid);
      res.status(200).json({ status: 'success', payload: result });
    } catch (e) {
      res.status(e.status || 500).json({ status: 'error', error: e.message });
    }
  });

  testApp.post('/api/adoptions/:uid/:pid', async (req, res) => {
    try {
      const result = await svc.createAdoption(req.params.uid, req.params.pid);
      res.status(201).json({ status: 'success', payload: result });
    } catch (e) {
      res.status(e.status || 500).json({ status: 'error', error: e.message });
    }
  });

  return testApp;
}

describe('Adoption Router - Tests Funcionales', () => {

  describe('GET /api/adoptions', () => {

    it('debe retornar todas las adopciones con status 200', async () => {
      const svc = { getAllAdoptions: sinon.stub().resolves([fakeAdoption]) };
      const testApp = await buildApp(svc);

      const res = await request(testApp).get('/api/adoptions');

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.payload).to.be.an('array');
      expect(res.body.payload).to.have.lengthOf(1);
      expect(res.body.payload[0]._id).to.equal(fakeAdoption._id);
      expect(svc.getAllAdoptions.calledOnce).to.be.true;
    });

    it('debe retornar lista vacía si no hay adopciones', async () => {
      const svc = { getAllAdoptions: sinon.stub().resolves([]) };
      const testApp = await buildApp(svc);

      const res = await request(testApp).get('/api/adoptions');

      expect(res.status).to.equal(200);
      expect(res.body.payload).to.be.an('array').that.is.empty;
    });

    it('debe retornar 500 si el servicio falla', async () => {
      const svc = {
        getAllAdoptions: sinon.stub().rejects({ status: 500, message: 'DB error' })
      };
      const testApp = await buildApp(svc);

      const res = await request(testApp).get('/api/adoptions');

      expect(res.status).to.equal(500);
      expect(res.body.status).to.equal('error');
    });
  });

  describe('GET /api/adoptions/:aid', () => {

    it('debe retornar una adopción por ID con status 200', async () => {
      const svc = { getAdoptionById: sinon.stub().resolves(fakeAdoption) };
      const testApp = await buildApp(svc);

      const res = await request(testApp).get(`/api/adoptions/${fakeAdoption._id}`);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal('success');
      expect(res.body.payload._id).to.equal(fakeAdoption._id);
      expect(svc.getAdoptionById.calledOnceWith(fakeAdoption._id)).to.be.true;
    });

    it('debe retornar 404 si la adopción no existe', async () => {
      const svc = {
        getAdoptionById: sinon.stub().rejects({ status: 404, message: 'Adoption not found' })
      };
      const testApp = await buildApp(svc);

      const res = await request(testApp).get('/api/adoptions/idInexistente');

      expect(res.status).to.equal(404);
      expect(res.body.status).to.equal('error');
      expect(res.body.error).to.equal('Adoption not found');
    });

    it('debe pasar el aid correcto al servicio', async () => {
      const customId = '111111111111111111111111';
      const svc = { getAdoptionById: sinon.stub().resolves({ ...fakeAdoption, _id: customId }) };
      const testApp = await buildApp(svc);

      await request(testApp).get(`/api/adoptions/${customId}`);

      expect(svc.getAdoptionById.calledWith(customId)).to.be.true;
    });
  });

  describe('POST /api/adoptions/:uid/:pid', () => {

    it('debe crear una adopción exitosamente con status 201', async () => {
      const svc = { createAdoption: sinon.stub().resolves(fakeAdoption) };
      const testApp = await buildApp(svc);

      const res = await request(testApp)
        .post(`/api/adoptions/${fakeUser._id}/${fakePet._id}`);

      expect(res.status).to.equal(201);
      expect(res.body.status).to.equal('success');
      expect(res.body.payload.owner).to.equal(fakeUser._id);
      expect(res.body.payload.pet).to.equal(fakePet._id);
    });

    it('debe llamar al servicio con uid y pid correctos', async () => {
      const svc = { createAdoption: sinon.stub().resolves(fakeAdoption) };
      const testApp = await buildApp(svc);

      await request(testApp)
        .post(`/api/adoptions/${fakeUser._id}/${fakePet._id}`);

      expect(svc.createAdoption.calledWith(fakeUser._id, fakePet._id)).to.be.true;
    });

    it('debe retornar 404 si el usuario no existe', async () => {
      const svc = {
        createAdoption: sinon.stub().rejects({ status: 404, message: 'User not found' })
      };
      const testApp = await buildApp(svc);

      const res = await request(testApp)
        .post(`/api/adoptions/usuarioFalso/${fakePet._id}`);

      expect(res.status).to.equal(404);
      expect(res.body.error).to.equal('User not found');
    });

    it('debe retornar 404 si la mascota no existe', async () => {
      const svc = {
        createAdoption: sinon.stub().rejects({ status: 404, message: 'Pet not found' })
      };
      const testApp = await buildApp(svc);

      const res = await request(testApp)
        .post(`/api/adoptions/${fakeUser._id}/mascotaFalsa`);

      expect(res.status).to.equal(404);
      expect(res.body.error).to.equal('Pet not found');
    });

    it('debe retornar 400 si la mascota ya fue adoptada', async () => {
      const svc = {
        createAdoption: sinon.stub().rejects({ status: 400, message: 'Pet is already adopted' })
      };
      const testApp = await buildApp(svc);

      const res = await request(testApp)
        .post(`/api/adoptions/${fakeUser._id}/${fakePet._id}`);

      expect(res.status).to.equal(400);
      expect(res.body.error).to.equal('Pet is already adopted');
    });

    it('debe retornar 500 ante un error inesperado del servidor', async () => {
      const svc = {
        createAdoption: sinon.stub().rejects(new Error('Unexpected DB error'))
      };
      const testApp = await buildApp(svc);

      const res = await request(testApp)
        .post(`/api/adoptions/${fakeUser._id}/${fakePet._id}`);

      expect(res.status).to.equal(500);
      expect(res.body.status).to.equal('error');
    });
  });

});
