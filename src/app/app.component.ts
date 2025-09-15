import { Component, ViewChild } from '@angular/core';
import { PdfJsViewerComponent } from "ng2-pdfjs-viewer";


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})



export class AppComponent {
  @ViewChild("pdfViewer") pdfViewer!: PdfJsViewerComponent;

  async goToPage(page: number) {
    await this.pdfViewer.goToPage(page);
  }
  
   retry() {
    // Logic to retry whatever operation failed
    console.log('Retry clicked');
  }
}



// import { Component, ViewChild } from '@angular/core';
// import { PdfJsViewerComponent } from 'ng2-pdfjs-viewer';

// @Component({
//   selector: 'app-pdf-viewer',
//   templateUrl: './app.component.html',
//   styleUrls: ['./app.component.scss']
// })
// export class AppComponent {
//   @ViewChild(PdfJsViewerComponent) private pdfViewer!: PdfJsViewerComponent;

//   pdfSrc = 'assets/test.pdf';
//   page = 1;
//   totalPages = 0;

//   zoomVal = 1.0;   // This will represent scale directly
//   zoomStep = 0.1;  // Zoom step for in/out

//   enableCloseIcon = true;
//   showFooter = false;
//   isDocViewerThumbnailsPane = false;

//   fitToScreen = true;
//   fitToWidth = false;

//   showAllPages = false;

//   // Called when PDF is loaded
//   onPdfLoad(event: any) {
//     this.totalPages = event.pdfDocument.numPages;
//     this.page = 1;

//     // fit to screen or width
//     if (this.fitToWidth) {
//       this.onFitToWidth();
//     } else if (this.fitToScreen) {
//       this.onFitToScreen();
//     }
//   }

//   updateZoom() {
//     this.pdfViewer.setZoom(this.zoomVal);
//   }

//   calcZoomVal() {
//     // Fit to container height (fit to screen)
//     const container = document.querySelector('.pdf-container') as HTMLElement;
//     if (!container) return;

//     // Calculate scale based on container height and original PDF height
//     const pdfHeight = this.pdfViewer.pdfDocument.getPage(this.page).then((page: any) => {
//       const viewport = page.getViewport({ scale: 1 });
//       const scale = container.clientHeight / viewport.height;
//       this.zoomVal = scale;
//       this.updateZoom();
//     });
//   }

//   calcZoomValForWidth() {
//     const container = document.querySelector('.pdf-container') as HTMLElement;
//     if (!container) {
//       this.zoomVal = 1;
//       this.updateZoom();
//       return;
//     }

//     this.pdfViewer.pdfDocument.getPage(this.page).then((page: any) => {
//       const viewport = page.getViewport({ scale: 1 });
//       let scale = container.clientWidth / viewport.width;
//       // Limit zoom max to 1 (100%)
//       scale = Math.min(scale, 1);
//       this.zoomVal = scale;
//       this.updateZoom();
//     });
//   }

//   onFitToScreen() {
//     this.fitToScreen = true;
//     this.fitToWidth = false;
//     this.calcZoomVal();
//   }

//   onFitToWidth() {
//     this.fitToWidth = true;
//     this.fitToScreen = false;
//     this.calcZoomValForWidth();
//   }

//   onZoomIn() {
//     this.zoomVal = Math.min(this.zoomVal + this.zoomStep, 5); // Max zoom 5x
//     this.fitToScreen = false;
//     this.fitToWidth = false;
//     this.updateZoom();
//   }

//   onZoomOut() {
//     this.zoomVal = Math.max(this.zoomVal - this.zoomStep, 0.1); // Min zoom 10%
//     this.fitToScreen = false;
//     this.fitToWidth = false;
//     this.updateZoom();
//   }

//   previous() {
//     if (this.page > 1) {
//       this.page--;
//       this.pdfViewer.goToPage(this.page);
//     }
//   }

//   next() {
//     if (this.page < this.totalPages) {
//       this.page++;
//       this.pdfViewer.goToPage(this.page);
//     }
//   }

//   openPage() {
//     if (this.page >= 1 && this.page <= this.totalPages) {
//       this.pdfViewer.goToPage(this.page);
//     }
//   }

//   closeDocumentViewer() {
//     alert('Close button clicked!');
//     // You can add actual logic to close/hide the viewer here
//   }

//   onPdfError(error: any) {
//     console.error('PDF load error:', error);
//   }

//   mouseEnter() {
//     this.showFooter = false;
//   }

//   mouseLeave() {
//     this.showFooter = true;
//   }
// }



// import { Component, ViewChild } from '@angular/core';
// import { PdfJsViewerComponent } from 'ng2-pdfjs-viewer';

// @Component({
//   selector: 'app-pdf-viewer',
//   templateUrl: './app.component.html',
//   styleUrls: ['./app.component.scss']
// })
// export class AppComponent {
//   @ViewChild(PdfJsViewerComponent) private pdfViewer!: PdfJsViewerComponent;

//   pdfSrc = 'assets/test.pdf';
//   page = 1;
//   pageNo = 1;
//   maxPageNo = 1;
//   totalPages = 0;

//   zoomVal = 1.0;
//   zoomStep = 0.1;

//   enableCloseIcon = true;
//   showFooter = false;
//   isDocViewerThumbnailsPane = false;

//   enableImageMovement = true;
//   enableZoom = true;

//   fitToScreen = true;
//   fitToWidth = false;

//   showAllPages = false;

//   pdfOriginalWidth: number | null = null;
//   pdfOriginalHeight: number | null = null;

//   pdfDocument: any;

//   onPdfLoad(event: any) {
//     this.pdfDocument = event.pdfDocument;
//     this.totalPages = this.pdfDocument.numPages;
//     this.maxPageNo = this.showAllPages ? this.totalPages : 1;
//     this.pageNo = 1;
//     this.page = 1;

//     this.pdfDocument.getPage(1).then((page: any) => {
//       const viewport = page.getViewport({ scale: 1 });
//       this.pdfOriginalWidth = viewport.width;
//       this.pdfOriginalHeight = viewport.height;

//       if (this.fitToWidth) {
//         this.calcZoomValForWidth();
//       } else if (this.fitToScreen) {
//         this.calcZoomVal();
//       }
//     });
//   }

//   updateZoom() {
//     this.pdfViewer.setZoom(`${(this.zoomVal * 100).toFixed(0)}%`);
//   }

//   // ...rest of your methods updated similarly, referencing this.pdfDocument
// }
