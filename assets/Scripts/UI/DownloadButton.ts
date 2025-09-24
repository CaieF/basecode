import { soundTypeEnum } from "../Enum/enum";
import AudioManager from "../Global/AudioManager";
import { PlayableSDK } from "../sdk/PlayableSDK";

const { ccclass, property } = cc._decorator;

@ccclass
export default class DownloadButton extends cc.Component {

    protected onLoad(): void {
        this.node.on(cc.Node.EventType.TOUCH_START, function (event) {
            AudioManager.Instance.playEffect(soundTypeEnum.click);
            // 去下载
            PlayableSDK.download();
            cc.log('ButtonCommonClass去下载');
        }, this);
    }
}