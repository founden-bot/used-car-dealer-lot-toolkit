/* global qrcode */
( function () {
	'use strict';

	const print = document.getElementById( 'dmvs-print' );
	if ( ! print ) {
		return;
	}
	const svgNamespace = 'http://www.w3.org/2000/svg';
	function createCode( url ) {
		// Browser serialization percent-encodes non-ASCII path segments.
		const address = new URL( url );
		if ( ! [ 'https:', 'http:' ].includes( address.protocol ) || address.href.length > 700 ) {
			throw new Error();
		}
		const qr = qrcode( 0, 'Q' );
		qr.addData( address.href, 'Byte' );
		qr.make();
		const count = qr.getModuleCount();
		const size = count + 8;
		const svg = document.createElementNS( svgNamespace, 'svg' );
		svg.setAttribute( 'viewBox', '0 0 ' + size + ' ' + size );
		svg.setAttribute( 'width', size * 12 );
		svg.setAttribute( 'height', size * 12 );
		svg.setAttribute( 'shape-rendering', 'crispEdges' );
		const paper = document.createElementNS( svgNamespace, 'rect' );
		paper.setAttribute( 'fill', '#ffffff' );
		paper.setAttribute( 'width', size );
		paper.setAttribute( 'height', size );
		svg.appendChild( paper );
		const ink = document.createElementNS( svgNamespace, 'path' );
		let path = '';
		for ( let y = 0; y < count; ++y ) {
			for ( let x = 0; x < count; ++x ) {
				if ( qr.isDark( y, x ) ) {
					path += 'M' + ( x + 4 ) + ' ' + ( y + 4 ) + 'h1v1h-1z';
				}
			}
		}
		ink.setAttribute( 'd', path );
		svg.appendChild( ink );
		return svg;
	}

	let ready = 0;
	document.querySelectorAll( '.dmvs-car' ).forEach( function ( car ) {
		try {
			const svg = createCode( car.querySelector( '.dmvs-url' ).href );
			car.querySelector( '.dmvs-code' ).appendChild( svg );
			const title = car.querySelector( '.dmvs-title-input' );
			const heading = car.querySelector( 'h2' );
			title.addEventListener( 'input', () => {
				heading.textContent = title.value.trim() || title.defaultValue;
			} );
			const input = car.querySelector( '.dmvs-input' );
			const label = car.querySelector( '.dmvs-stock' );
			function updateStock() {
				const stock = input.value.trim();
				label.textContent = stock.startsWith( '#' ) ? stock : '#' + stock;
				label.hidden = ! input.value.trim();
			}
			input.addEventListener( 'input', updateStock );
			updateStock();
			const save = car.querySelector( '.dmvs-save' );
			save.addEventListener( 'click', function () {
				const blob = new Blob( [ new XMLSerializer().serializeToString( svg ) ], { type: 'image/svg+xml' } );
				const link = document.createElement( 'a' );
				link.href = URL.createObjectURL( blob );
				link.download = 'vehicle-' + save.dataset.dmvsId + '-qr.svg';
				document.body.appendChild( link );
				link.click();
				link.remove();
				setTimeout( () => URL.revokeObjectURL( link.href ), 30000 );
			} );
			save.disabled = false;
			car.classList.add( 'dmvs-ready' );
			ready++;
		} catch {
			car.querySelector( '.dmvs-error' ).hidden = false;
		}
	} );
	document.getElementById( 'dmvs-status' ).hidden = true;
	print.disabled = ! ready;
	print.addEventListener( 'click', () => window.print() );
}() );
