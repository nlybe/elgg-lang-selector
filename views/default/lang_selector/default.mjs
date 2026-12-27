/**
 * @module lang_selector/default
 */
import 'jquery';
import elgg from 'elgg';

function setCookie(name, value, days) {
	const date = new Date();
	date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));

	document.cookie = name + '=' + value + '; expires=' + date.toUTCString() + '; SameSite=Lax; path=/';
}

$(document).on('click', '.language-selector-toggle', function (e) {
	const $elem = $(this);
	if ($elem.is('.elgg-state-selected')) {
		// do not change current language
		e.preventDefault();
		return;
	}

	$elem.siblings().addBack().removeClass('elgg-state-selected');
	$elem.addClass('elgg-state-selected');

	if (elgg.is_logged_in()) {
		// the link calls the lang_selector/change action
		return;
	}

	e.preventDefault();

	const settings = elgg.data.lang_selector;
	const new_lang = $elem.data('language');
	let url_forward = document.location.href;

	setCookie('client_language', new_lang, 7);

	if (settings.url_rewrite) {
		const url = elgg.parse_url(url_forward);	// ref url
		const path_arr = url.path.split('/');
		path_arr.shift();							// remove the 1st empty element

		if (settings.allowed_languages.includes(path_arr[0])) {
			path_arr[0] = new_lang;
			let fpath = path_arr.join('/');
			if (url.query) {
				fpath = fpath + '?' + url.query;
			}

			url_forward = elgg.normalize_url(fpath);
		}
	}

	elgg.forward(url_forward);
});
