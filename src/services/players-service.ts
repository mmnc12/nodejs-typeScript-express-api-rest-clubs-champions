import { PlayerModel } from "../model/player-model";
import { StatisticsModel } from "../model/statistic-model";
import * as PlayerRepository from "../repositories/players-repository";
import * as httpResponse from "../utils/http-helper";

export const getPlayerService = async () => {
    const data = await PlayerRepository.findAllPlayers();
    let response = null;

    if (data) {
        response = await httpResponse.ok(data);
    } else {
        response = await httpResponse.noContent();
    }

    return response;
};

export const getPlayerByIdService = async (id: number) => {
    const data = await PlayerRepository.findPlayerById(id);
    let response = null;

    if (data) {
        response = await httpResponse.ok(data)
    } else {
        response = await httpResponse.noContent();
    }

    return response;
};

export const createPlayerService = async (player: PlayerModel) => {
    let response = null;

    if (Object.keys(player).length !== 0) {
        await PlayerRepository.insertPlayer(player);
        response = await httpResponse.create();
    } else {
        response = await httpResponse.badRequest()
    }
    
    return response;
};

export const deletePlayerService = async (id: number) => {
    let response = null;
    const isDelete = await PlayerRepository.deleteOnPlayer(id);
    
    if (isDelete) {
        response = await httpResponse.ok({ message: "deleted"});
    } else {
        response = await httpResponse.badRequest();
    }

    return response;
};

export const updatePlayerService = async (id: number, statistics: StatisticsModel) => {
    const data = await PlayerRepository.findAndModifyPlayer(id, statistics);
    let response = null;

    if (Object.keys(data).length === 0) {
        response = await httpResponse.badRequest();
    } else {
        response = await httpResponse.ok(data);
    }

    return response;
};
