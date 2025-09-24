import Singleton from "../Base/Singleton";
import { PrefabTypeEnum } from "../Enum/enum";
import DataManager from "./DataManager";


export class ObjectPoolManager extends Singleton {
    public static get Instance() {
        return super.GetInstance<ObjectPoolManager>();
    }

    private objectPool: cc.Node;
    private map: Map<string, cc.Node[]> = new Map();

    public get(type: string) {
        if (!this.objectPool) {
            this.objectPool = new cc.Node("ObjectPool");
            this.objectPool.setParent(DataManager.Instance.content);
        }

        if (!this.map.has(type)) {
            this.map.set(type, []);
            const container = new cc.Node(type + "Pool");
            container.setParent(this.objectPool);
        }

        const nodes: cc.Node[] = this.map.get(type);
        if (!nodes.length) {
            const prefab = DataManager.Instance.prefabMap.get(type as PrefabTypeEnum);
            const node = cc.instantiate(prefab);
            node.name = type;
            node.setParent(this.objectPool.getChildByName(type + "Pool"));
            node.active = true;
            return node;
        } else {
            const node = nodes.pop();
            node.active = true;
            return node;
        }
    }

    public ret(node: cc.Node) {
        node.active = false;
        this.map.get(node.name).push(node);
    }
}