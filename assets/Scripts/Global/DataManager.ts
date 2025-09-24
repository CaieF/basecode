import Singleton from "../Base/Singleton";
import { EventEnum, PrefabTypeEnum } from "../Enum/enum";
import EventManager from "./EventManager";


export default class DataManager extends Singleton {
    public static get Instance() {
        return super.GetInstance<DataManager>();
    }

    public textureMap: Map<string, cc.SpriteFrame> = new Map();
    public prefabMap: Map<PrefabTypeEnum, cc.Prefab> = new Map();

    public content: cc.Node;


}