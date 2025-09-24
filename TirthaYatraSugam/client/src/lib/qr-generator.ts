export function generateQRCodeData(bookingData: {
  id: string;
  templeId: string;
  bookingDate: string;
  timeSlot: string;
  contactName: string;
}): string {
  // Generate QR code data string
  const qrData = {
    bookingId: bookingData.id,
    temple: bookingData.templeId,
    date: bookingData.bookingDate,
    time: bookingData.timeSlot,
    name: bookingData.contactName,
    verified: true,
    timestamp: Date.now()
  };
  
  return btoa(JSON.stringify(qrData));
}

export function generateQRCodeSVG(data: string): string {
  // Simple QR code SVG placeholder - in real implementation, use a QR library
  return `
    <svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="white"/>
      <g fill="black">
        <!-- QR Code pattern placeholder -->
        <rect x="20" y="20" width="160" height="160" fill="none" stroke="black" stroke-width="2"/>
        <rect x="30" y="30" width="20" height="20"/>
        <rect x="70" y="30" width="20" height="20"/>
        <rect x="110" y="30" width="20" height="20"/>
        <rect x="150" y="30" width="20" height="20"/>
        <rect x="30" y="70" width="20" height="20"/>
        <rect x="70" y="70" width="20" height="20"/>
        <rect x="110" y="70" width="20" height="20"/>
        <rect x="150" y="70" width="20" height="20"/>
        <rect x="30" y="110" width="20" height="20"/>
        <rect x="70" y="110" width="20" height="20"/>
        <rect x="110" y="110" width="20" height="20"/>
        <rect x="150" y="110" width="20" height="20"/>
        <rect x="30" y="150" width="20" height="20"/>
        <rect x="70" y="150" width="20" height="20"/>
        <rect x="110" y="150" width="20" height="20"/>
        <rect x="150" y="150" width="20" height="20"/>
      </g>
      <text x="100" y="190" text-anchor="middle" font-family="Arial" font-size="10" fill="black">
        ${data.substring(0, 20)}...
      </text>
    </svg>
  `;
}
