import Singleton from "../Base/Singleton";
import { soundPathEnum, soundTypeEnum } from "../Enum/enum";
import { ResourceManager } from "./ResourceManager";

export default class AudioManager extends Singleton {

    public static get Instance(): AudioManager {
        return super.GetInstance<AudioManager>();
    }

    // private _music: Map<>
    private _effect: Map<number, cc.AudioClip> = new Map();

    private effectClips: Map<soundTypeEnum, cc.AudioClip> = new Map();

    private _mute: boolean = true;  // 是否静音

    private _masterVolume: number = 1;  // 音量

    public get masterVolume(): number {
        return this._masterVolume;
    }

    private _effectVolume: number = 1;  // 音效音量

    public get effectVolume(): number {
        return this._effectVolume;
    }

    public setMasterVolume(value: number): void {
        if (value < 0) value = 0;
        else if (value > 1) value = 1;

        this._masterVolume = value;
    }

    public setEffectVolume(value: number): void {
        if (value < 0) value = 0;
        else if (value > 1) value = 1;

        this._effectVolume = value;
        let realVolume = this._effectVolume * this._masterVolume;
        this._effect.forEach((clip, id) => {
            cc.audioEngine.setVolume(id, realVolume);
        })
    }

    public playEffect(url: soundTypeEnum, loop: boolean = false): void {
        if (this._mute) return;
        let clip = this.effectClips.get(url);
        let id: number = 0;
        let cb = () => {
            this._effect.set(id, clip);
            if (!loop) cc.audioEngine.setFinishCallback(id, () => {
                this._effect.delete(id);
            })
        }

        if (clip) {
            id = cc.audioEngine.play(clip, loop, this._masterVolume * this._effectVolume);
            cb();
        } else {
            ResourceManager.Instance.loadRes(soundPathEnum[url], cc.AudioClip).then((asset: cc.AudioClip) => {
                id = cc.audioEngine.play(asset, loop, this._masterVolume * this._effectVolume);
                this.effectClips.set(url, asset);
                clip = this.effectClips.get(url);
                cb();
            })
        }
    }

    public stopEffect(url: soundTypeEnum): void {
        this._effect.forEach((_clips, id) => {
            if (_clips === this.effectClips.get(url)) {
                cc.audioEngine.stop(id);
                this._effect.delete(id);
            }
        })
    }

    public stopAllEffect(): void {
        this._effect.forEach((_clips, id) => {
            cc.audioEngine.stop(id);
            this._effect.delete(id);
        })
    }

    public pauseEffect(clip: cc.AudioClip): void {
        this._effect.forEach((_clips, id) => {
            if (_clips === clip) {
                cc.audioEngine.pause(id);
            }
        })
    }

    public pauseAllEffect(): void {
        this._effect.forEach((_clips, id) => {
            cc.audioEngine.pause(id);
        })
    }

    public resumeEffect(clip: cc.AudioClip): void {
        this._effect.forEach((_clips, id) => {
            if (_clips === clip) {
                cc.audioEngine.resume(id);
            }
        })
    }

    public resumeAllEffect(): void {
        this._effect.forEach((_clips, id) => {
            cc.audioEngine.resume(id);
        })
    }

    public set mute(value: boolean) {
        this._mute = value;
        if (value) {
            this.setMasterVolume(0);
            this.stopAllEffect();
        } else {
            this.setMasterVolume(1);
        }
    }

    public get mute(): boolean {
        return this._mute;
    }
}