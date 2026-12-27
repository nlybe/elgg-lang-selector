<?php
/**
 * Language Selector
 * @package lang_selector 
 */

namespace LangSelector;

class JsData {

	/**
	 * Passes the plugin settings to the client side (elgg.data.lang_selector)
	 *
	 * @param \Elgg\Event $event 'elgg.data', 'page'
	 *
	 * @return array
	 */
	public function __invoke(\Elgg\Event $event) {
		$return = $event->getValue();

		$return['lang_selector'] = [
			'url_rewrite' => LangSelectorOptions::isLangRewriteURLEnabled(),
			'allowed_languages' => lang_selector_get_allowed_translations(),
		];

		return $return;
	}
}
