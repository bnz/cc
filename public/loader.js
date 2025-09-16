window.loadTrcc = (filePath) => {
	fetch(filePath + 'asset-manifest.json').then(response => response.json()).then(mapping => {
		const filename = mapping.files['main.js'];
		var script = document.createElement('script');
		script.src = filePath + filename;
		script.defer = true;
		document.getElementsByTagName('head')[0].appendChild(script);
		script.onload = () => {
			window.dispatchEvent(new CustomEvent('trccPluginLaunch', {
				detail: { commType: 'trcc' }
			}));
		}
	});
}