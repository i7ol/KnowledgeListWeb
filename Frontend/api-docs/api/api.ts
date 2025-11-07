export * from './authenticationController.service';
import { AuthenticationControllerService } from './authenticationController.service';
export * from './kienThucController.service';
import { KienThucControllerService } from './kienThucController.service';
export * from './userController.service';
import { UserControllerService } from './userController.service';
export const APIS = [AuthenticationControllerService, KienThucControllerService, UserControllerService];
