import '@wizeworks/lens-react/install';

// WizeLens: React reports every commit to a global hook that react-dom reads
// once, when it loads. This import installs that hook before hydration, so each
// render is timed per component. The provider sends the data only when this
// page's server traces it.
