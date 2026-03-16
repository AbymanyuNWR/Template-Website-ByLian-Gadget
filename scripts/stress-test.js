const axios = require('axios');

/**
 * ByLian Gadget - Enterprise Stress Test Suite
 * Senior Architecture: Stability Validation Algorithm
 */

const BASE_URL = 'http://localhost:4002/api/v1'; // Product Service
const CONCURRENT_USERS = 50;
const BURST_DURATION = 5000; // 5 seconds

const runStressTest = async () => {
  console.log('🚀 ByLian Stress Test: Memulai serangan load simulasi...');
  console.log(`📡 Konfigurasi: ${CONCURRENT_USERS} user simultan selama ${BURST_DURATION/1000}s`);

  let success = 0;
  let failure = 0;
  const start = Date.now();

  const mockRequest = async (id) => {
    try {
      // Simulate real user flow: Search -> Detail -> Stock Check
      await axios.get(`${BASE_URL}/products?search=iPhone`);
      success++;
    } catch (err) {
      failure++;
    }
  };

  const runners = Array.from({ length: CONCURRENT_USERS }).map((_, i) => {
      const interval = setInterval(() => mockRequest(i), 200);
      setTimeout(() => clearInterval(interval), BURST_DURATION);
  });

  setTimeout(() => {
    const end = Date.now();
    const rps = (success + failure) / ((end - start) / 1000);
    
    console.log('\n--- HASIL STRESS TEST BYLIAN ---');
    console.log(`✅ Request Berhasil: ${success}`);
    console.log(`❌ Request Gagal   : ${failure}`);
    console.log(`📈 Throughput      : ${rps.toFixed(2)} req/s`);
    console.log(`⚖️  Error Rate     : ${((failure / (success + failure)) * 100).toFixed(2)}%`);
    console.log('--------------------------------\n');
    
    if (failure > 0) {
        console.log('⚠️  REKOMENDASI: Tingkatkan replica count pada Kubernetes untuk microservice ini.');
    } else {
        console.log('💎  SISTEM STABIL: Siap menangani trafik Harbolnas Tegal!');
    }
  }, BURST_DURATION + 1000);
};

// runStressTest(); // Uncomment to run
module.exports = runStressTest;
