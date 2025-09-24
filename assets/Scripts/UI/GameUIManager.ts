// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import { EventEnum } from "../Enum/enum";
import AudioManager from "../Global/AudioManager";
import EventManager from "../Global/EventManager";
import { PlayableSDK } from "../sdk/PlayableSDK";

const { ccclass, property } = cc._decorator;

@ccclass
export default class GameUIManager extends cc.Component {

    private gameMain: cc.Node;
    private gameBg: cc.Node;

    private isFirstClick: boolean = false;
    private isAudioEnabled: boolean = true;

    protected onLoad(): void {
        PlayableSDK.adapter();
        PlayableSDK.gameReady();
    }

    protected start(): void {
        this.gameMain = cc.find("Canvas/gameRoot/gameNode/gameMain");
        this.gameBg = cc.find("Canvas/gameRoot/gameBg");

        cc.view.setResizeCallback(() => {
            this.resize();
            EventManager.Instance.emit(EventEnum.SizeChange);
        })
        this.resize();

        cc.Canvas.instance.node.on(cc.Node.EventType.TOUCH_START, this.audioFun, this);
        cc.find("Canvas").on("AudioSource", this.audioFun, this)
    }

    private setMute() {
        if (this.isAudioEnabled) {
            if (this.isFirstClick) {
                AudioManager.Instance.mute = false;
            }
        } else {
            AudioManager.Instance.mute = true;
        }
    }

    private audioPlay(value: boolean) {
        let audioSource: cc.AudioSource = this.node.getComponent(cc.AudioSource);
        if (value) {
            if (this.isFirstClick && this.isAudioEnabled) {
                if (audioSource) audioSource.play();
            }
        } else {
            if (audioSource) audioSource.stop();
        }
    }

    /**播放背景音乐*/
    private audioFun() {
        if (!this.isFirstClick) {
            this.isFirstClick = true
            this.audioPlay(true);
            this.setMute()
            cc.find('Canvas').emit("AudioSource");
            PlayableSDK.onInteracted();
        }
    }

    private resize() {
        if (isNaN(cc.winSize.width) || isNaN(cc.winSize.height) || cc.winSize.width <= 0 || cc.winSize.height <= 0) return;

        this.openPhysics(false);
        this.scheduleOnce(() => {
            this.openPhysics(true);
        }, 0.3);

        const pinState: boolean = cc.winSize.height > cc.winSize.width ? true : false;   // 判断是否竖屏

        const val = cc.winSize.width / cc.winSize.height;   // 屏幕比例

        if (pinState) {
            if (val > 0.7) {
                // ipad 竖屏
                cc.Canvas.instance.fitHeight = true;
                cc.Canvas.instance.fitWidth = false;
            } else {
                // 手机竖屏
                cc.Canvas.instance.fitHeight = false;
                cc.Canvas.instance.fitWidth = true;
            }
        } else {
            // 手机横屏
            cc.Canvas.instance.fitHeight = true;
            cc.Canvas.instance.fitWidth = false;
        }

        cc.director.getScene().getComponentsInChildren(cc.Widget).forEach(function (widget) {
            widget.updateAlignment();
        })


        if (pinState) {
            this.gameBg.getChildByName('left').active = false;
            this.gameBg.getChildByName('right').active = false;
            this
        } else {
            this.gameBg.getChildByName('left').active = true;
            this.gameBg.getChildByName('right').active = true;
        }

        if (!pinState && val < 1.5) {
            this.gameBg.getChildByName('left').scale = 0.5;
            this.gameBg.getChildByName('right').scale = 0.5;
        } else {
            this.gameBg.getChildByName('left').scale = 1;
            this.gameBg.getChildByName('right').scale = 1;
        }

        // console.log("resize", cc.winSize.width, cc.winSize.height, pinState, val);
    }

    private openPhysics(isShow: boolean) {
        this.gameMain.active = isShow;
    }
}
