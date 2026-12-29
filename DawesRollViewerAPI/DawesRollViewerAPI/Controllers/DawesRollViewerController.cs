using DawesRollViewerAPI.Interface;
using DawesRollViewerAPI.ViewModel;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using System.Globalization;
using System.Text.Json;
namespace DawesRollViewerAPI.Controllers
{
    public class DawesRollViewerController : Controller, IDawesRollViewerController
    {
        private readonly IDawesRollViewerRepository _IDawesRollViewerRepository;
        private readonly IMapping _mapper;

        public DawesRollViewerController(IDawesRollViewerRepository IDawesRollViewerRepository, IMapping mapper)
        {
            _IDawesRollViewerRepository = IDawesRollViewerRepository;
            _mapper = mapper;
        }

        // GET: DawesRollViewer/GetIndianByID
        [HttpGet]
        public async Task<IActionResult> GetIndianByID(int? IndianID, string TribeRelationship)
        {
            var result = await _IDawesRollViewerRepository.GetIndianByID(IndianID, TribeRelationship);
            var IndianViewModel = _mapper.MapEntityToViewModel(result);
            return Ok(IndianViewModel);
        }

        // GET: DawesRollViewer/GetCherokeeIndianByID
        [HttpGet]
        public async Task<IActionResult> GetCherokeeIndianByID(int? IndianID, string TribeRelationship)
        {
            var result = await _IDawesRollViewerRepository.GetCherokeeIndianByID(IndianID, TribeRelationship);
            var CherokeeIndianViewModel = _mapper.MapDawesRollEntityToDawesRollViewModel(result);
            return Ok(CherokeeIndianViewModel);
        }

        // GET: DawesRollViewer/GetChoctawIndianByID
        [HttpGet]
        public async Task<IActionResult> GetChoctawIndianByID(int? IndianID, string TribeRelationship)
        {
            var result = await _IDawesRollViewerRepository.GetChoctawIndianByID(IndianID, TribeRelationship);
            var ChoctawIndianViewModel = _mapper.MapDawesRollEntityToDawesRollViewModel(result);
            return Ok(ChoctawIndianViewModel);
        }

        // GET: DawesRollViewer/GetChickasawIndianByID
        [HttpGet]
        public async Task<IActionResult> GetChickasawIndianByID(int? IndianID, string TribeRelationship)
        {
            var result = await _IDawesRollViewerRepository.GetChickasawIndianByID(IndianID, TribeRelationship);
            var ChickasawIndianViewModel = _mapper.MapDawesRollEntityToDawesRollViewModel(result);
            return Ok(ChickasawIndianViewModel);
        }


        // GET: DawesRollViewer/GetCreekIndianByID
        [HttpGet]
        public async Task<IActionResult> GetCreekIndianByID(int? IndianID, string TribeRelationship)
        {
            var result = await _IDawesRollViewerRepository.GetCreekIndianByID(IndianID, TribeRelationship);
            var CreekIndianViewModel = _mapper.MapDawesRollEntityToDawesRollViewModel(result);
            return Ok(CreekIndianViewModel);
        }


        // GET: DawesRollViewer/GetSeminoleIndianByID
        [HttpGet]
        public async Task<IActionResult> GetSeminoleIndianByID(int? IndianID, string TribeRelationship)
        {
            var result = await _IDawesRollViewerRepository.GetSeminoleIndianByID(IndianID, TribeRelationship);
            var SeminoleIndianViewModel = _mapper.MapDawesRollEntityToDawesRollViewModel(result);
            return Ok(SeminoleIndianViewModel);
        }

        // GET: DawesRollViewer/GetCatawbaIndianByID
        [HttpGet]
        public async Task<IActionResult> GetCatawbaIndianByID(int? IndianID, string TribeRelationship)
        {
            var result = await _IDawesRollViewerRepository.GetCatawbaIndianByID(IndianID, TribeRelationship);
            var CatawbaIndianViewModel = _mapper.MapCatawbaRollEntityToCatawbaRollViewModel(result);
            return Ok(CatawbaIndianViewModel);
        }

        // GET: DawesRollViewer/GetGuionMillerIndianByID
        [HttpGet]
        public async Task<IActionResult> GetGuionMillerIndianByID(int? IndianID, string TribeRelationship)
        {
            var result = await _IDawesRollViewerRepository.GetGuionMillerIndianByID(IndianID, TribeRelationship);
            var GuionMillerIndianViewModel = _mapper.MapGuionMillerRollEntityToGuionMillerRollViewModel(result);
            return Ok(GuionMillerIndianViewModel);
        }

        // GET: DawesRollViewer/GetAllCherokeeIndians
        [HttpGet]
        public async Task<IActionResult> GetAllCherokeeIndians()
        {
            var result = await _IDawesRollViewerRepository.GetAllCherokeeIndians();
            var listOfAllCherokeeIndians = result
                .Select(x => _mapper.MapDawesRollEntityToDawesRollViewModel(x))
                .ToList();
            return Ok(listOfAllCherokeeIndians);
        }

        // GET: DawesRollViewer/GetAllChickasawIndians
        [HttpGet]
        public async Task<IActionResult> GetAllChickasawIndians()
        {
            var result = await _IDawesRollViewerRepository.GetAllChickasawIndians();
            var listOfAllChickasawIndians = result
                .Select(x => _mapper.MapDawesRollEntityToDawesRollViewModel(x))
                .ToList();
            return Ok(listOfAllChickasawIndians);
        }

        // GET: DawesRollViewer/GetAllChoctawIndians
        [HttpGet]
        public async Task<IActionResult> GetAllChoctawIndians()
        {
            var result = await _IDawesRollViewerRepository.GetAllChoctawIndians();
            var listOfAllChoctawIndians = result
                .Select(x => _mapper.MapDawesRollEntityToDawesRollViewModel(x))
                .ToList();
            return Ok(listOfAllChoctawIndians);
        }

        // GET: DawesRollViewer/GetAllCreekIndians
        [HttpGet]
        public async Task<IActionResult> GetAllCreekIndians()
        {
            var result = await _IDawesRollViewerRepository.GetAllCreekIndians();
            var listOfAllCreekIndians = result
                .Select(x => _mapper.MapDawesRollEntityToDawesRollViewModel(x))
                .ToList();
            return Ok(listOfAllCreekIndians);
        }

        // GET: DawesRollViewer/GetAllIndians
        [HttpGet]
        public async Task<IActionResult> GetAllIndians()
        {
            var result = await _IDawesRollViewerRepository.GetAllIndians();
            var listOfAllIndians = result
                .Select(x => _mapper.MapEntityToViewModel(x))
                .ToList();
            return Ok(listOfAllIndians);
        }

        // GET: DawesRollViewer/GetAllSeminoleIndians
        [HttpGet]
        public async Task<IActionResult> GetAllSeminoleIndians()
        {
            var result = await _IDawesRollViewerRepository.GetAllSeminoleIndians();
            var listOfAllSeminoleIndians = result
                .Select(x => _mapper.MapDawesRollEntityToDawesRollViewModel(x))
                .ToList();
            return Ok(listOfAllSeminoleIndians);
        }

        // GET: DawesRollViewer/GetAllCatawbaIndians
        [HttpGet]
        public async Task<IActionResult> GetAllCatawbaIndians()
        {
            var result = await _IDawesRollViewerRepository.GetAllCatawbaIndians();
            var listOfAllCatawbaIndians = result
                .Select(x => _mapper.MapCatawbaRollEntityToCatawbaRollViewModel(x))
                .ToList();
            return Ok(listOfAllCatawbaIndians);
        }

        // GET: DawesRollViewer/GetAllGuionMillerIndians
        [HttpGet]
        public async Task<IActionResult> GetAllGuionMillerIndians()
        {
            var result = await _IDawesRollViewerRepository.GetAllGuionMillerIndians();
            var listOfAllGuionMillerIndians = result
                .Select(x => _mapper.MapGuionMillerRollEntityToGuionMillerRollViewModel(x))
                .ToList();
            return Ok(listOfAllGuionMillerIndians);
        }
    }
}

