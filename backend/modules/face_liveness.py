import cv2
import numpy as np

from skimage.feature import local_binary_pattern
from skimage.feature import hog


class FaceLivenessExtractor:

    def __init__(self):
        self.radius = 1
        self.points = 8 * self.radius

    def preprocess(self, image_path):

        image = cv2.imread(str(image_path))

        image = cv2.resize(image, (128, 128))

        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

        return image, gray

    def extract_lbp(self, gray):

        lbp = local_binary_pattern(
            gray,
            self.points,
            self.radius,
            method="uniform"
        )

        hist, _ = np.histogram(
            lbp.ravel(),
            bins=np.arange(0, self.points + 3),
            range=(0, self.points + 2)
        )

        hist = hist.astype(float)

        hist /= (hist.sum() + 1e-6)

        return hist

    def extract_hog(self, gray):

        return hog(
            gray,
            orientations=9,
            pixels_per_cell=(8, 8),
            cells_per_block=(2, 2),
            block_norm="L2-Hys"
        )

    def extract_hsv(self, image):

        hsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)

        hist = cv2.calcHist(
            [hsv],
            [0, 1, 2],
            None,
            [8, 8, 8],
            [0, 180, 0, 256, 0, 256]
        )

        hist = cv2.normalize(hist, hist).flatten()

        return hist

    def extract_features(self, image_path):

        image, gray = self.preprocess(image_path)

        lbp = self.extract_lbp(gray)

        hog_features = self.extract_hog(gray)

        hsv = self.extract_hsv(image)

        return np.concatenate([
            lbp,
            hog_features,
            hsv
        ])