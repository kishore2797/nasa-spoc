import { Router } from 'express';
import { classify, getClassifications } from '../data/spoc.js';
const router = Router();

router.get('/classifications', (req, res) => res.json(getClassifications()));
router.post('/classify', (req, res) => res.status(201).json(classify(req.body.imageId)));

export default router;
