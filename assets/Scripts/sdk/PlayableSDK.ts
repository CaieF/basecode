

/**平台类型 */
export enum PlayableType {
    Unity = 'unity',
    Applovin = 'applovin',
    Mintegral = 'mintegral',
    Ironsource = 'ironsource',
    Bigo = 'bigo',
    Facebook = 'facebook',
    Vungle = 'vungle',
    Tiktok = 'tiktok',
    Kwai = 'kwai',//快手
    Moloco = "moloco",
}
/**
 * 试玩SDK
 */
export class PlayableSDK {
    /**
     * 下载跳转
     */
    public static download(b?: boolean) {
        this.HttpAPI(2)
        if (window.__PlayableSDK) {
            window.__PlayableSDK.download(b);
        }

    }

    /**sdk适配 */
    public static adapter() {
        if (window.__PlayableSDK) {
            window.__PlayableSDK.adapter();
        }
    }

    /**加载完 */
    public static gameReady() {
        if (window.__PlayableSDK) {
            window.__PlayableSDK.gameReady();
        }
    }

    /**试玩结束 */
    public static gameEnd() {
        this.HttpAPI(3)
        if (window.__PlayableSDK) {
            window.__PlayableSDK.gameEnd();
        }
    }

    /**进入交互事件 */
    public static onInteracted() {
        this.HttpAPI(1)
        if (window.__PlayableSDK) {
            window.__PlayableSDK.onInteracted();
        }
    }

    /**埋点 */
    public static HttpAPI(action: number) {
        console.log(">>>action", action)
        //Mindworks
        if (window['HttpAPI']) {
            window['HttpAPI'].sendPoint("action&action=" + action);
        }
    }

}

