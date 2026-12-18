
# Use official Playwright image
FROM mcr.microsoft.com/playwright:v1.65.1-noble

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy project files
COPY . .

# Install Playwright browsers (optional if versions match image)
# RUN npx playwright install

# Default command
CMD ["npx", "playwright", "test"]

# CMD ["tail", "-f", "/dev/null"]
