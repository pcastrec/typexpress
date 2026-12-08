import { beforeEach, describe, vi } from "vitest";
import { PrefController } from "../../src/controllers/preference.controller.js";

const { preferenceMock, profileMock } = vi.hoisted(() => ({
    preferenceMock: {
        save: vi.fn()
    },
    profileMock: {
        findOne: vi.fn(),
        save: vi.fn()
    }
}))

describe('Preference Controller', () => {
    let req: any, res: any, controller: PrefController

    beforeEach(() => {
        vi.clearAllMocks()
        controller = new PrefController()
        req = {
            body: {},
            params: {},
            user: { id: 1 }
        }
        res = {
            sendStatus: vi.fn().mockReturnThis(),
            status: vi.fn().mockReturnThis(),
            json: vi.fn().mockReturnThis()
        }
    })


})