import { Router } from 'express'
import userController from './controller'

const router = Router()

// define routes
router.route('/v1/users')
.get(userController.getV1Users)
.post(userController.createV1User)
router.route('/v2/users')
.post(userController.createV2User)

export default router
