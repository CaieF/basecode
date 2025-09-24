window.__PlayableSDK = {
    iosUrl: "",
    androidUrl: "",
    //下载
    download(b) {
        //  //google https://analytics.google.com/analytics/web/#/
        //  try {
        //     gtag('event', "download_082201", {
        //         'test_2': "2222",
        //     });
        // } catch (e) {
        //     console.error('google analytics:Track err:', e);
        // }
        //mraid
        if (window.mraid) {
            let userAgent = navigator.userAgent || navigator.vendor;
            let url = window.__PlayableSDK.iosUrl;
            if (/android/i.test(userAgent)) {
                url = window.__PlayableSDK.androidUrl;
            }
            mraid.open(url);
        }

        //Ironsource
        if (window.dapi && window.dapi.openStoreUrl) {
            window.dapi.openStoreUrl();
        };
        //Mindworks
        if (window.install) {
            window.install();
        };
        //Facebook-moloco
        if (window.FbPlayableAd && window.FbPlayableAd.onCTAClick) {
            window.FbPlayableAd.onCTAClick();
        }
        /**Vungle */
        parent.postMessage('download', '*');

        /**Tiktok */
        if (window.openAppStore) {
            window.openAppStore();
        };

        //BIGO
        if (window.BGY_MRAID && window.BGY_MRAID.open) {
            window.BGY_MRAID.open();
        };
        //快手
        if (window.ks_playable_openAppStore) {
            window.ks_playable_openAppStore();
        };
    },
    adapter() {
        window.addEventListener('ad-event-pause', function () {
        });
        window.addEventListener('ad-event-resume', function () {
        });
    },
    //游戏准备好了-加载完
    gameReady() {
        //Mindworks
        if (window.gameReady) {
            window.gameReady();
        };
        //BIGO
        if (window.BGY_MRAID && window.BGY_MRAID.gameReady) {
            window.BGY_MRAID.gameReady();
        };
        //快手
        if (window.ks_playable_exposurePage) {
            window.ks_playable_exposurePage();
        };
    },
    //试玩结束
    gameEnd() {
        //Mindworks
        if (window.gameEnd) {
            window.gameEnd();
        };
        /**Vungle */
        parent.postMessage('complete', '*');
        //BIGO
        if (window.BGY_MRAID && window.BGY_MRAID.gameEnd) {
            window.BGY_MRAID.gameEnd();
        };
    },
    //进入交互事件
    onInteracted() {
        // //google https://analytics.google.com/analytics/web/#/
        // try {
        //     gtag('event', "interacted_082201", {
        //         'test_1': "1111",
        //     });
        // } catch (e) {
        //     console.error('google analytics:Track err:', e);
        // }
        /**Vungle */
        parent.postMessage('interacted', '*');
        //快手
        if (window.ks_playable_startPlay) {
            window.ks_playable_startPlay();
        };
    }
};

// do something
if (!window.gameStart) window.gameStart = function () { };
// do something 
if (!window.gameClose) window.gameClose = function () { };
