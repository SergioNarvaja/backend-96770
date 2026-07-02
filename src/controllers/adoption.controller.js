import AdoptionService from '../services/adoption.service.js';

const service = new AdoptionService();

export const getAllAdoptions = async (req, res) => {
  try {
    const adoptions = await service.getAllAdoptions();
    res.status(200).json({ status: 'success', payload: adoptions });
  } catch (err) {
    res.status(err.status || 500).json({ status: 'error', error: err.message });
  }
};

export const getAdoption = async (req, res) => {
  try {
    const adoption = await service.getAdoptionById(req.params.aid);
    res.status(200).json({ status: 'success', payload: adoption });
  } catch (err) {
    res.status(err.status || 500).json({ status: 'error', error: err.message });
  }
};

export const createAdoption = async (req, res) => {
  try {
    const adoption = await service.createAdoption(req.params.uid, req.params.pid);
    res.status(201).json({ status: 'success', payload: adoption });
  } catch (err) {
    res.status(err.status || 500).json({ status: 'error', error: err.message });
  }
};
