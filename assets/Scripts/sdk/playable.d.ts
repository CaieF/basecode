/**
 * 扩展接口
 */
interface Window {
    /**SDK平台类型 */
    SDKTYPE: string;
    /**当前试玩文件名版本 */
    p_version: string;
    __isPlayable: boolean;
    /**本地化语言 */
    __language: string;
    /**sdk */
    __PlayableSDK: IConfig;

}

interface IConfig {
    /**下载 */
    download: (b: boolean) => void;
    /**游戏准备完毕 */
    gameReady: () => void;
    /**游戏结束 */
    gameEnd: () => void;
    /**第一次交互 */
    onInteracted: () => void;
    /**平台适配 */
    adapter: () => void;
}
