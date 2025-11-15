/* tslint:disable */
/* eslint-disable */
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import type { TsoaRoute } from '@tsoa/runtime';
import {  fetchMiddlewares, ExpressTemplateService } from '@tsoa/runtime';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { RedirectController } from './../controllers/redirect-controller';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { PingController } from './../controllers/ping-controller';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { UserController } from './../controllers/user/user-controller';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { NotificationServiceController } from './../controllers/user/notification-controller';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { CreateShortenController } from './../controllers/links/create-shorten-controller';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { ActionsShortenController } from './../controllers/links/actions-shorten-controller';
import type { Request as ExRequest, Response as ExResponse, RequestHandler, Router } from 'express';



// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

const models: TsoaRoute.Models = {
    "IUserSchema": {
        "dataType": "refObject",
        "properties": {
            "email": {"dataType":"string","required":true},
            "id": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "mongoose.Types.ObjectId": {
        "dataType": "refAlias",
        "type": {"dataType":"string","validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ClerkWebhookPayload": {
        "dataType": "refObject",
        "properties": {
            "data": {"dataType":"nestedObjectLiteral","nestedProperties":{"email_addresses":{"dataType":"array","array":{"dataType":"nestedObjectLiteral","nestedProperties":{"verification":{"dataType":"nestedObjectLiteral","nestedProperties":{"status":{"dataType":"string"}},"additionalProperties":{"dataType":"any"}},"email_address":{"dataType":"string"},"id":{"dataType":"string"}},"additionalProperties":{"dataType":"any"}}},"last_name":{"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"enum","enums":[null]}]},"first_name":{"dataType":"string"},"id":{"dataType":"string","required":true}},"additionalProperties":{"dataType":"any"},"required":true},
            "type": {"dataType":"string"},
        },
        "additionalProperties": {"dataType":"any"},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "NotificationType": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["info"]},{"dataType":"enum","enums":["success"]},{"dataType":"enum","enums":["warning"]},{"dataType":"enum","enums":["error"]},{"dataType":"enum","enums":["all"]},{"dataType":"enum","enums":["read"]},{"dataType":"enum","enums":["unread"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "INotification": {
        "dataType": "refObject",
        "properties": {
            "userId": {"dataType":"string","required":true},
            "type": {"ref":"NotificationType","required":true},
            "title": {"dataType":"string"},
            "message": {"dataType":"string","required":true},
            "read": {"dataType":"boolean","required":true},
            "createdAt": {"dataType":"datetime","required":true},
            "link": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateNotificationParams": {
        "dataType": "refObject",
        "properties": {
            "userId": {"dataType":"string"},
            "message": {"dataType":"string"},
            "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["info"]},{"dataType":"enum","enums":["success"]},{"dataType":"enum","enums":["warning"]},{"dataType":"enum","enums":["error"]}]},
            "title": {"dataType":"string"},
            "link": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "IGetallNotificationResult": {
        "dataType": "refObject",
        "properties": {
            "notifications": {"dataType":"array","array":{"dataType":"refObject","ref":"INotification"},"required":true},
            "totalPages": {"dataType":"double","required":true},
            "currentPage": {"dataType":"double","required":true},
            "totalItems": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "markNotificationsAsReadDTO": {
        "dataType": "refObject",
        "properties": {
            "notificationId": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ShortenedUrlOutput": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{"clicks":{"dataType":"double","required":true},"userId":{"dataType":"string","required":true},"shortenedUrl":{"dataType":"string","required":true},"originalUrl":{"dataType":"string","required":true},"id":{"dataType":"string","required":true}},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ICreateNewShortenParams": {
        "dataType": "refObject",
        "properties": {
            "originalUrl": {"dataType":"string"},
            "userId": {"dataType":"string"},
            "customUrl": {"dataType":"string"},
            "expiresAt": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "IShortenedUrlSchema": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "originalUrl": {"dataType":"string","required":true},
            "shortenedUrl": {"dataType":"string","required":true},
            "userId": {"dataType":"string","required":true},
            "clicks": {"dataType":"double","required":true},
            "expiresAt": {"dataType":"datetime"},
            "status": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["active"]},{"dataType":"enum","enums":["inactive"]},{"dataType":"enum","enums":["pending"]},{"dataType":"enum","enums":["expired"]}],"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "IGetAllShortenResult": {
        "dataType": "refObject",
        "properties": {
            "shortenedUrls": {"dataType":"array","array":{"dataType":"refObject","ref":"IShortenedUrlSchema"},"required":true},
            "totalPages": {"dataType":"double","required":true},
            "currentPage": {"dataType":"double","required":true},
            "totalItems": {"dataType":"double","required":true},
            "totalClicks": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "IShortenEditableFields": {
        "dataType": "refObject",
        "properties": {
            "originalUrl": {"dataType":"string"},
            "shortenedUrl": {"dataType":"string"},
            "expiresAt": {"dataType":"datetime"},
            "status": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "IEditShortenParamsBody": {
        "dataType": "refObject",
        "properties": {
            "newData": {"ref":"IShortenEditableFields"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "IDeleteShorten": {
        "dataType": "refObject",
        "properties": {
            "shortenedIuid": {"dataType":"string","required":true},
            "shortenedUrl": {"dataType":"string"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
};
const templateService = new ExpressTemplateService(models, {"noImplicitAdditionalProperties":"throw-on-extras","bodyCoercion":true});

// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa




export function RegisterRoutes(app: Router) {

    // ###########################################################################################################
    //  NOTE: If you do not see routes for all of your controllers in this file, then you might not have informed tsoa of where to look
    //      Please look into the "controllerPathGlobs" config option described in the readme: https://github.com/lukeautry/tsoa
    // ###########################################################################################################


    
        const argsRedirectController_redirect: Record<string, TsoaRoute.ParameterSchema> = {
                shortenedUrl: {"in":"path","name":"shortenedUrl","required":true,"dataType":"string"},
        };
        app.get('/:shortenedUrl',
            ...(fetchMiddlewares<RequestHandler>(RedirectController)),
            ...(fetchMiddlewares<RequestHandler>(RedirectController.prototype.redirect)),

            async function RedirectController_redirect(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsRedirectController_redirect, request, response });

                const controller = new RedirectController();

              await templateService.apiHandler({
                methodName: 'redirect',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsPingController_ping: Record<string, TsoaRoute.ParameterSchema> = {
        };
        app.put('/Ping/Teste',
            ...(fetchMiddlewares<RequestHandler>(PingController)),
            ...(fetchMiddlewares<RequestHandler>(PingController.prototype.ping)),

            async function PingController_ping(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsPingController_ping, request, response });

                const controller = new PingController();

              await templateService.apiHandler({
                methodName: 'ping',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsUserController_createUser: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"IUserSchema"},
        };
        app.post('/user/create',
            ...(fetchMiddlewares<RequestHandler>(UserController)),
            ...(fetchMiddlewares<RequestHandler>(UserController.prototype.createUser)),

            async function UserController_createUser(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsUserController_createUser, request, response });

                const controller = new UserController();

              await templateService.apiHandler({
                methodName: 'createUser',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 201,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsUserController_createUserWithClerkWebhook: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"ClerkWebhookPayload"},
        };
        app.post('/user/create-with-clerk-webhook',
            ...(fetchMiddlewares<RequestHandler>(UserController)),
            ...(fetchMiddlewares<RequestHandler>(UserController.prototype.createUserWithClerkWebhook)),

            async function UserController_createUserWithClerkWebhook(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsUserController_createUserWithClerkWebhook, request, response });

                const controller = new UserController();

              await templateService.apiHandler({
                methodName: 'createUserWithClerkWebhook',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 201,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsNotificationServiceController_createNotification: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"CreateNotificationParams"},
                req: {"in":"request","name":"req","required":true,"dataType":"object"},
        };
        app.post('/user/notifications/create',
            ...(fetchMiddlewares<RequestHandler>(NotificationServiceController)),
            ...(fetchMiddlewares<RequestHandler>(NotificationServiceController.prototype.createNotification)),

            async function NotificationServiceController_createNotification(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsNotificationServiceController_createNotification, request, response });

                const controller = new NotificationServiceController();

              await templateService.apiHandler({
                methodName: 'createNotification',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 201,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsNotificationServiceController_getAllNotifications: Record<string, TsoaRoute.ParameterSchema> = {
                req: {"in":"request","name":"req","required":true,"dataType":"object"},
                page: {"in":"query","name":"page","required":true,"dataType":"double"},
                limit: {"in":"query","name":"limit","required":true,"dataType":"double"},
                filter: {"in":"query","name":"filter","required":true,"dataType":"union","subSchemas":[{"dataType":"enum","enums":["info"]},{"dataType":"enum","enums":["success"]},{"dataType":"enum","enums":["warning"]},{"dataType":"enum","enums":["error"]},{"dataType":"enum","enums":["all"]},{"dataType":"enum","enums":["read"]},{"dataType":"enum","enums":["unread"]}]},
        };
        app.get('/user/notifications/all',
            ...(fetchMiddlewares<RequestHandler>(NotificationServiceController)),
            ...(fetchMiddlewares<RequestHandler>(NotificationServiceController.prototype.getAllNotifications)),

            async function NotificationServiceController_getAllNotifications(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsNotificationServiceController_getAllNotifications, request, response });

                const controller = new NotificationServiceController();

              await templateService.apiHandler({
                methodName: 'getAllNotifications',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsNotificationServiceController_markNotificationsAsRead: Record<string, TsoaRoute.ParameterSchema> = {
                req: {"in":"request","name":"req","required":true,"dataType":"object"},
                body: {"in":"body","name":"body","required":true,"ref":"markNotificationsAsReadDTO"},
        };
        app.patch('/user/notifications/mark-as-read',
            ...(fetchMiddlewares<RequestHandler>(NotificationServiceController)),
            ...(fetchMiddlewares<RequestHandler>(NotificationServiceController.prototype.markNotificationsAsRead)),

            async function NotificationServiceController_markNotificationsAsRead(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsNotificationServiceController_markNotificationsAsRead, request, response });

                const controller = new NotificationServiceController();

              await templateService.apiHandler({
                methodName: 'markNotificationsAsRead',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsCreateShortenController_createShortLink: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"ICreateNewShortenParams"},
                req: {"in":"request","name":"req","required":true,"dataType":"object"},
        };
        app.post('/links/shorten',
            ...(fetchMiddlewares<RequestHandler>(CreateShortenController)),
            ...(fetchMiddlewares<RequestHandler>(CreateShortenController.prototype.createShortLink)),

            async function CreateShortenController_createShortLink(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsCreateShortenController_createShortLink, request, response });

                const controller = new CreateShortenController();

              await templateService.apiHandler({
                methodName: 'createShortLink',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsCreateShortenController_getAllShorten: Record<string, TsoaRoute.ParameterSchema> = {
                req: {"in":"request","name":"req","required":true,"dataType":"object"},
                page: {"in":"query","name":"page","required":true,"dataType":"double"},
                limit: {"in":"query","name":"limit","required":true,"dataType":"double"},
                filter: {"in":"query","name":"filter","required":true,"dataType":"union","subSchemas":[{"dataType":"enum","enums":["all"]},{"dataType":"enum","enums":["active"]},{"dataType":"enum","enums":["inactive"]},{"dataType":"enum","enums":["pending"]},{"dataType":"enum","enums":["expired"]}]},
                filterInput: {"in":"query","name":"filterInput","dataType":"string"},
        };
        app.get('/links/all-shorten',
            ...(fetchMiddlewares<RequestHandler>(CreateShortenController)),
            ...(fetchMiddlewares<RequestHandler>(CreateShortenController.prototype.getAllShorten)),

            async function CreateShortenController_getAllShorten(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsCreateShortenController_getAllShorten, request, response });

                const controller = new CreateShortenController();

              await templateService.apiHandler({
                methodName: 'getAllShorten',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsCreateShortenController_getStatisticsLastMonth: Record<string, TsoaRoute.ParameterSchema> = {
                req: {"in":"request","name":"req","required":true,"dataType":"object"},
        };
        app.get('/links/statistics/last-month',
            ...(fetchMiddlewares<RequestHandler>(CreateShortenController)),
            ...(fetchMiddlewares<RequestHandler>(CreateShortenController.prototype.getStatisticsLastMonth)),

            async function CreateShortenController_getStatisticsLastMonth(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsCreateShortenController_getStatisticsLastMonth, request, response });

                const controller = new CreateShortenController();

              await templateService.apiHandler({
                methodName: 'getStatisticsLastMonth',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsActionsShortenController_updateShortLink: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"IEditShortenParamsBody"},
                req: {"in":"request","name":"req","required":true,"dataType":"object"},
        };
        app.patch('/links/actions/update/shorten',
            ...(fetchMiddlewares<RequestHandler>(ActionsShortenController)),
            ...(fetchMiddlewares<RequestHandler>(ActionsShortenController.prototype.updateShortLink)),

            async function ActionsShortenController_updateShortLink(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsActionsShortenController_updateShortLink, request, response });

                const controller = new ActionsShortenController();

              await templateService.apiHandler({
                methodName: 'updateShortLink',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsActionsShortenController_deleteShortenLink: Record<string, TsoaRoute.ParameterSchema> = {
                body: {"in":"body","name":"body","required":true,"ref":"IDeleteShorten"},
                req: {"in":"request","name":"req","required":true,"dataType":"object"},
        };
        app.put('/links/actions/delete/shorten',
            ...(fetchMiddlewares<RequestHandler>(ActionsShortenController)),
            ...(fetchMiddlewares<RequestHandler>(ActionsShortenController.prototype.deleteShortenLink)),

            async function ActionsShortenController_deleteShortenLink(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsActionsShortenController_deleteShortenLink, request, response });

                const controller = new ActionsShortenController();

              await templateService.apiHandler({
                methodName: 'deleteShortenLink',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa


    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
}

// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
