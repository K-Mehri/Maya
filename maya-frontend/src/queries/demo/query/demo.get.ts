import { apiClient } from "../../../core/axios";
import { routersEnum } from "../../../core/enum/routersEnum";

export interface DemoGetResponseModel {
    data: string,
    statusCode: number,
    status: string
}

export const demoGet = async (name: string) => {
    return await apiClient.get<DemoGetResponseModel>(routersEnum.DEMO + `/get/${name}`)
}