(function () {
    const container = document.getElementById('changelogContent');
    if (!container) return;

    container.innerHTML = `
        <div class="changelog-item">
            <div class="product-item changelog-card">
                <div class="product-info">
                    <div class="product-header">
                        <span class="product-name" data-i18n="siteUpdate">site update</span>
                    </div>
                </div>
                <div class="product-action">
                    <button class="btn-action changelog-toggle-btn">info</button>
                </div>
            </div>

            <div class="changelog-log">
                <div class="changelog-log-inner">

                    <div class="changelog-date-item">
                        <div class="changelog-date-header" data-i18n="date16">December 22, 2026</div>
                        <div class="log-list-wrap">
                            <ul class="log-list">
                                <li data-i18n="log16_9" data-pin="top">all products are available on GitHub again</li>
                                <li data-i18n="log16_1">added - themes support in 404 and No internet connection page</li>
                                <li data-i18n="log16_2">added - pancha tool 2.5 file</li>
                                <li data-i18n="log16_3">added - github repository pages</li>
                                <li data-i18n="log16_4">added - detection browser language and device's theme</li>
                                <li data-i18n="log16_5">added - noscript message for JS-disabled browsers</li>
                                <li data-i18n="log16_6">improved - themes, preloader, lightbox and service worker</li>
                                <li data-i18n="log16_7">fixed - localStorage issues</li>
                                <li data-i18n="log16_8">fixed - many bugs and issues</li>
                            </ul>
                        </div>
                    </div>

                    <div class="changelog-date-item changelog-item-newyear">
                        <div class="changelog-date-header" data-i18n="date15">December 2, 2026</div>
                        <div class="log-list-wrap">
                            <ul class="log-list">
                                <li data-i18n="log15_1">removed - main page</li>
                                <li data-i18n="log15_2">added - new year theme</li>
                                <li data-i18n="log15_3">fixed - text size</li>
                                <li data-i18n="log15_4">added - text hiding</li>
                                <li data-i18n="log15_5">reworked - 404 page</li>
                                <li data-i18n="log15_6">added - pancha tool 3+ (preview)</li>
                                <li data-i18n="log15_7">fixed - some issues with white theme</li>
                            </ul>
                        </div>
                    </div>

                    <div class="changelog-date-item">
                        <div class="changelog-date-header" data-i18n="date14">November 2, 2026</div>
                        <div class="log-list-wrap">
                            <ul class="log-list">
                                <li data-i18n="log14_13" data-pin="top">All products have been temporarily moved to GitLab, GitHub will also become available again soon.</li>
                                <li data-i18n="log14_1">added - telegram icons</li>
                                <li data-i18n="log14_2">added - date display to changelogs</li>
                                <li data-i18n="log14_3">added - ability to view product information clicking product icon</li>
                                <li data-i18n="log14_4">reworked - mobile version</li>
                                <li data-i18n="log14_5">added - release date in product info</li>
                                <li data-i18n="log14_6">added - ability to open links directly in contact (click on the text to copy)</li>
                                <li data-i18n="log14_8">fixed - localization problems</li>
                                <li data-i18n="log14_9">added - programming language icons</li>
                                <li data-i18n="log14_10">fixed - some issues with text</li>
                                <li data-i18n="log14_11">removed - halloween theme</li>
                                <li data-i18n="log14_12">added - preload manager</li>
                                <li data-i18n="log14_15">improved - image viewer (lightbox)</li>
                                <li data-i18n="log14_16">added - ability to open info by clicking on site update</li>
                                <li data-i18n="log14_17">fixed - font issues</li>
                                <li data-i18n="log14_18">reworked - downloading</li>
                                <li data-i18n="log14_19">fixed - accordion animation speed</li>
                                <li data-i18n="log14_20">fixed - active date highlighting</li>
                                <li data-i18n="log14_21">reworked - Changelog</li>
                                <li data-i18n="log14_22">reworked - main page</li>
                            </ul>
                        </div>
                    </div>

                    <div class="changelog-date-item changelog-item-halloween">
                        <div class="changelog-date-header" data-i18n="date13">October 14, 2026</div>
                        <div class="log-list-wrap">
                            <ul class="log-list log-list-halloween">
                                <li data-i18n="log13_1">added - halloween theme</li>
                                <li data-i18n="log13_2">fixed - scrolling in products</li>
                                <li data-i18n="log13_3">improved - mobile version</li>
                                <li data-i18n="log13_4">fixed - animation in changelog</li>
                            </ul>
                        </div>
                    </div>

                    <div class="changelog-date-item">
                        <div class="changelog-date-header" data-i18n="date12">September 30, 2026</div>
                        <div class="log-list-wrap">
                            <ul class="log-list">
                                <li data-i18n="log12_1">added - Product pages</li>
                                <li data-i18n="log12_2">added - Direct download</li>
                                <li data-i18n="log12_3">added - Screenshots</li>
                                <li data-i18n="log12_4">added - Header</li>
                                <li data-i18n="log12_5">added - pancha tool sapphire</li>
                                <li data-i18n="log12_6">added - sidebar icons</li>
                                <li data-i18n="log12_7">reworked - rounding ppx</li>
                                <li data-i18n="log12_8">reworked - color on tab hover</li>
                                <li data-i18n="log12_9">reworked - Download to GitHub</li>
                                <li data-i18n="log12_10">reworked - Changelog</li>
                                <li data-i18n="log12_11">reworked - About us</li>
                            </ul>
                        </div>
                    </div>

                    <div class="changelog-date-item">
                        <div class="changelog-date-header" data-i18n="date11">September 25, 2026</div>
                        <div class="log-list-wrap">
                            <ul class="log-list">
                                <li data-i18n="log2">added - About us.</li>
                                <li data-i18n="log3">added - Live telegram channel.</li>
                                <li data-i18n="log4">added - Telegram channel.</li>
                                <li data-i18n="log5">added - Changelog.</li>
                            </ul>
                        </div>
                    </div>

                </div>
            </div>
        </div>

        <div class="changelog-item">
            <div class="product-item changelog-card">
                <div class="product-info">
                    <div class="product-header">
                        <span class="product-name" data-i18n="launcherUpdate">pancha launcher update</span>
                    </div>
                </div>
                <div class="product-action">
                    <button class="btn-action changelog-toggle-btn">info</button>
                </div>
            </div>

            <div class="changelog-log">
                <div class="changelog-log-inner">
                    <div class="changelog-date-item">
                        <div class="changelog-date-header" data-i18n="launcher_date_dec22">December 22, 2026</div>
                        <div class="log-list-wrap">
                            <ul class="log-list">
                                <li data-i18n="launcher_dec22_1">added - GitHub in repository</li>
                                <li data-i18n="launcher_dec22_2">added - icon in window title and taskbar</li>
                                <li data-i18n="launcher_dec22_3">improved - performance</li>
                                <li data-i18n="launcher_dec22_4">improved - ToolTips</li>
                                <li data-i18n="launcher_dec22_5">fixed - some localization issues</li>
                                <li data-i18n="launcher_dec22_6">fixed - many bugs and issues</li>
                            </ul>
                        </div>
                    </div>
                    <div class="changelog-date-item">
                        <div class="changelog-date-header" data-i18n="launcher_date_new">December 10, 2026</div>
                        <div class="log-list-wrap">
                            <ul class="log-list">
                                <li data-i18n="launcher_new_log1">added - ToolTips</li>
                                <li data-i18n="launcher_new_log2">added - opening the website when clicking on the pancha launcher</li>
                                <li data-i18n="launcher_new_log3">added - 175 dpi scale</li>
                                <li data-i18n="launcher_new_log4">removed - collapse from changelog</li>
                            </ul>
                        </div>
                    </div>
                    <div class="changelog-date-item">
                        <div class="changelog-date-header" data-i18n="launcher_date">November 4, 2026</div>
                        <div class="log-list-wrap">
                            <ul class="log-list">
                                <li data-i18n="launcher_log1">fixed - download issue</li>
                                <li data-i18n="launcher_log2">fixed - issues with changelog</li>
                                <li data-i18n="launcher_log3">fixed - issues with python checks</li>
                                <li data-i18n="launcher_log4">fixed - issues with animation</li>
                                <li data-i18n="launcher_log5">fixed - issues with animation</li>
                                <li data-i18n="launcher_log6">improved - performance</li>
                                <li data-i18n="launcher_log7">added - support for changing dpi scale for changelog</li>
                                <li data-i18n="launcher_log8">added - support for changing language for changelog</li>
                                <li data-i18n="launcher_log9">added - icon to open repository</li>
                            </ul>
                        </div>
                    </div>
                    <div class="changelog-date-item">
                        <div class="changelog-date-header" data-i18n="launcher_date_oct">October 16, 2026</div>
                        <div class="log-list-wrap">
                            <ul class="log-list">
                                <li data-i18n="launcher_oct_1">reworked - log manager</li>
                                <li data-i18n="launcher_oct_2">reworked - gui</li>
                                <li data-i18n="launcher_oct_3">some improvements</li>
                            </ul>
                        </div>
                    </div>
                    <div class="changelog-date-item">
                        <div class="changelog-date-header" data-i18n="launcher_date_aug">August 22, 2026</div>
                        <div class="log-list-wrap">
                            <ul class="log-list">
                                <li data-i18n="launcher_aug_1">added - pancha tool 3+ preview</li>
                                <li data-i18n="launcher_aug_2">improved - checks for Python+libraries</li>
                                <li data-i18n="launcher_aug_3">reworked - log manager</li>
                                <li data-i18n="launcher_aug_4">added - 2 page to products</li>
                                <li data-i18n="launcher_aug_5">improved - menu</li>
                                <li data-i18n="launcher_aug_6">added - animations when opening settings</li>
                                <li data-i18n="launcher_aug_7">added - new icons</li>
                                <li data-i18n="launcher_aug_8">improved - transparency effect</li>
                                <li data-i18n="launcher_aug_9">settings looks more compact</li>
                            </ul>
                        </div>
                    </div>
                    <div class="changelog-date-item">
                        <div class="changelog-date-header" data-i18n="launcher_date_jul25">July 25, 2026</div>
                        <div class="log-list-wrap">
                            <ul class="log-list">
                                <li data-i18n="launcher_jul25_1">added - Kabanlo product</li>
                                <li data-i18n="launcher_jul25_2">added - pancha Tool Sapphire product</li>
                                <li data-i18n="launcher_jul25_3">added - panchality preview</li>
                                <li data-i18n="launcher_jul25_4">added - exit button</li>
                                <li data-i18n="launcher_jul25_5">added - blur to the changelog window</li>
                                <li data-i18n="launcher_jul25_6">improved - downloading and checks for Python+libraries</li>
                                <li data-i18n="launcher_jul25_7">improved - menu</li>
                                <li data-i18n="launcher_jul25_8">added - animations for the "Save" button in the settings</li>
                                <li data-i18n="launcher_jul25_9">added - tab switching animations</li>
                                <li data-i18n="launcher_jul25_10">added - close animation</li>
                            </ul>
                        </div>
                    </div>
                    <div class="changelog-date-item">
                        <div class="changelog-date-header" data-i18n="launcher_date_jul19">July 19, 2026</div>
                        <div class="log-list-wrap">
                            <ul class="log-list">
                                <li data-i18n="launcher_jul19_1">PanchaLauncher out!</li>
                                <li data-i18n="launcher_jul19_2">reworked - ui</li>
                                <li data-i18n="launcher_jul19_3">removed - Obfuscation</li>
                                <li data-i18n="launcher_jul19_4">added - the ability to delete a product</li>
                                <li data-i18n="launcher_jul19_5">added - changelog window</li>
                                <li data-i18n="launcher_jul19_6">all functions rewritten</li>
                            </ul>
                        </div>
                    </div>
                    <div class="changelog-date-item">
                        <div class="changelog-date-header" data-i18n="launcher_date_jun">June 1, 2026</div>
                        <div class="log-list-wrap">
                            <ul class="log-list">
                                <li data-i18n="launcher_jun_1">improved - localization</li>
                                <li data-i18n="launcher_jun_2">improved - performance</li>
                                <li data-i18n="launcher_jun_3">added - new product: kabanlo</li>
                                <li data-i18n="launcher_jun_4">fixed - language switch</li>
                                <li data-i18n="launcher_jun_5">improved - Python detection</li>
                                <li data-i18n="launcher_jun_6">added - theme and language persistence between sessions</li>
                                <li data-i18n="launcher_jun_7">reworked - styles for CheckBox and ComboBox</li>
                                <li data-i18n="launcher_jun_8">added - new product: Pancha-Tool-sapphire</li>
                                <li data-i18n="launcher_jun_9">fixed - win11 TLS incompatibility</li>
                                <li data-i18n="launcher_jun_10">added - downloaded products</li>
                            </ul>
                        </div>
                    </div>
                    <div class="changelog-date-item">
                        <div class="changelog-date-header" data-i18n="launcher_date_may">May 9, 2026</div>
                        <div class="log-list-wrap">
                            <ul class="log-list">
                                <li data-i18n="launcher_may_1">improved - localization</li>
                                <li data-i18n="launcher_may_2">improved - performance</li>
                                <li data-i18n="launcher_may_3">added - animation to notification</li>
                                <li data-i18n="launcher_may_4">added - pancha tool 3+ preview</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="changelog-item">
            <div class="product-item changelog-card">
                <div class="product-info">
                    <div class="product-header">
                        <span class="product-name" data-i18n="tool25Update">pancha tool 2.5 update</span>
                    </div>
                </div>
                <div class="product-action">
                    <button class="btn-action changelog-toggle-btn">info</button>
                </div>
            </div>

            <div class="changelog-log">
                <div class="changelog-log-inner">
                    <div class="changelog-date-item">
                        <div class="changelog-date-header" data-i18n="tool25_date">January 30, 2026</div>
                        <div class="log-list-wrap">
                            <ul class="log-list">
                                <li data-i18n="tool25_log1">fixed - Meowing pancha</li>
                                <li data-i18n="tool25_log2">fixed - Meowing xiao</li>
                                <li data-i18n="tool25_log3">reworked - ui</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
})();