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
        public async Task<JsonResult> GetIndianByID(int? IndianID)
        {

            var indianViewModel = _mapper.MapEntityToViewModel(await _IDawesRollViewerRepository.GetIndianByID(IndianID));
            if (indianViewModel == null)
            {

                return new JsonResult(new Exception("Could Not Find Job With Specified ID").Message);
            }

            return new JsonResult(JsonConvert.SerializeObject(indianViewModel));
        }

        // GET: DawesRollViewer/GetCherokeeIndianByID
        [HttpGet]
        public async Task<JsonResult> GetCherokeeIndianByID(int? IndianID)
        {

            var indianViewModel = _mapper.MapDawesRollEntityToDawesRollViewModel(await _IDawesRollViewerRepository.GetCherokeeIndianByID(IndianID));
            if (indianViewModel == null)
            {

                return new JsonResult(new Exception("Could Not Find Job With Specified ID").Message);
            }

            return new JsonResult(JsonConvert.SerializeObject(indianViewModel));
        }

        // GET: DawesRollViewer/GetChoctawIndianByID
        [HttpGet]
        public async Task<JsonResult> GetChoctawIndianByID(int? IndianID)
        {

            var indianViewModel = _mapper.MapDawesRollEntityToDawesRollViewModel(await _IDawesRollViewerRepository.GetChoctawIndianByID(IndianID));
            if (indianViewModel == null)
            {

                return new JsonResult(new Exception("Could Not Find Job With Specified ID").Message);
            }

            return new JsonResult(JsonConvert.SerializeObject(indianViewModel));
        }

        // GET: DawesRollViewer/GetChickasawIndianByID
        [HttpGet]
        public async Task<JsonResult> GetChickasawIndianByID(int? IndianID)
        {

            var indianViewModel = _mapper.MapDawesRollEntityToDawesRollViewModel(await _IDawesRollViewerRepository.GetChickasawIndianByID(IndianID));
            if (indianViewModel == null)
            {

                return new JsonResult(new Exception("Could Not Find Job With Specified ID").Message);
            }

            return new JsonResult(JsonConvert.SerializeObject(indianViewModel));
        }


        // GET: DawesRollViewer/GetCreekIndianByID
        [HttpGet]
        public async Task<JsonResult> GetCreekIndianByID(int? IndianID)
        {

            var indianViewModel = _mapper.MapDawesRollEntityToDawesRollViewModel(await _IDawesRollViewerRepository.GetCreekIndianByID(IndianID));
            if (indianViewModel == null)
            {

                return new JsonResult(new Exception("Could Not Find Job With Specified ID").Message);
            }

            return new JsonResult(JsonConvert.SerializeObject(indianViewModel));
        }


        // GET: DawesRollViewer/GetSeminoleIndianByID
        [HttpGet]
        public async Task<JsonResult> GetSeminoleIndianByID(int? IndianID)
        {

            var indianViewModel = _mapper.MapDawesRollEntityToDawesRollViewModel(await _IDawesRollViewerRepository.GetSeminoleIndianByID(IndianID));
            if (indianViewModel == null)
            {

                return new JsonResult(new Exception("Could Not Find Job With Specified ID").Message);
            }

            return new JsonResult(JsonConvert.SerializeObject(indianViewModel));
        }

        // GET: DawesRollViewer/GetCatawbaIndianByID
        [HttpGet]
        public async Task<JsonResult> GetCatawbaIndianByID(int? IndianID)
        {

            var indianViewModel = _mapper.MapCatawbaRollEntityToCatawbaRollViewModel(await _IDawesRollViewerRepository.GetCatawbaIndianByID(IndianID));
            if (indianViewModel == null)
            {

                return new JsonResult(new Exception("Could Not Find Job With Specified ID").Message);
            }

            return new JsonResult(JsonConvert.SerializeObject(indianViewModel));
        }

        // GET: DawesRollViewer/GetAllCherokeeIndians
        [HttpGet]
        public async Task<JsonResult> GetAllCherokeeIndians()
        {
            var listOfAllCherokeeIndians = new List<DawesRollIndianViewModel>();
            var result = await _IDawesRollViewerRepository.GetAllCherokeeIndians();
            result.ForEach(x =>
            {
                listOfAllCherokeeIndians.Add(_mapper.MapDawesRollEntityToDawesRollViewModel(x));
            });
            return new JsonResult(JsonConvert.SerializeObject(listOfAllCherokeeIndians));
        }

        // GET: DawesRollViewer/GetAllChickasawIndians
        [HttpGet]
        public async Task<JsonResult> GetAllChickasawIndians()
        {
            var listOfAllChickasawIndians = new List<DawesRollIndianViewModel>();
            var result = await _IDawesRollViewerRepository.GetAllChickasawIndians();
            result.ForEach(x =>
            {
                listOfAllChickasawIndians.Add(_mapper.MapDawesRollEntityToDawesRollViewModel(x));
            });
            return new JsonResult(JsonConvert.SerializeObject(listOfAllChickasawIndians));
        }

        // GET: DawesRollViewer/GetAllChoctawIndians
        [HttpGet]
        public async Task<JsonResult> GetAllChoctawIndians()
        {
            var listOfAllChoctawIndians = new List<DawesRollIndianViewModel>();
            var result = await _IDawesRollViewerRepository.GetAllChoctawIndians();
            result.ForEach(x =>
            {
                listOfAllChoctawIndians.Add(_mapper.MapDawesRollEntityToDawesRollViewModel(x));
            });
            return new JsonResult(JsonConvert.SerializeObject(listOfAllChoctawIndians));
        }

        // GET: DawesRollViewer/GetAllCreekIndians
        [HttpGet]
        public async Task<JsonResult> GetAllCreekIndians()
        {
            var listOfAllCreekIndians = new List<DawesRollIndianViewModel>();
            var result = await _IDawesRollViewerRepository.GetAllCreekIndians();
            result.ForEach(x =>
            {
                listOfAllCreekIndians.Add(_mapper.MapDawesRollEntityToDawesRollViewModel(x));
            });
            return new JsonResult(JsonConvert.SerializeObject(listOfAllCreekIndians));
        }

        // GET: DawesRollViewer/GetAllIndians
        [HttpGet]
        public async Task<JsonResult> GetAllIndians()
        {
            var listOfAllIndians = new List<IndianViewModel>();
            var result = await _IDawesRollViewerRepository.GetAllIndians();
            result.ForEach(x =>
            {
                listOfAllIndians.Add(_mapper.MapEntityToViewModel(x));
            });
            return new JsonResult(JsonConvert.SerializeObject(listOfAllIndians));
        }

        // GET: DawesRollViewer/GetAllSeminoleIndians
        [HttpGet]
        public async Task<JsonResult> GetAllSeminoleIndians()
        {
            var listOfAllSeminoleIndians = new List<DawesRollIndianViewModel>();
            var result = await _IDawesRollViewerRepository.GetAllSeminoleIndians();
            result.ForEach(x =>
            {
                listOfAllSeminoleIndians.Add(_mapper.MapDawesRollEntityToDawesRollViewModel(x));
            });
            return new JsonResult(JsonConvert.SerializeObject(listOfAllSeminoleIndians));
        }

        // GET: DawesRollViewer/GetAllCatawbaIndians
        [HttpGet]
        public async Task<JsonResult> GetAllCatawbaIndians()
        {
            var listOfAllCatawbaIndians = new List<CatawbaRollIndianViewModel>();
            var result = await _IDawesRollViewerRepository.GetAllCatawbaIndians();
            result.ForEach(x =>
            {
                listOfAllCatawbaIndians.Add(_mapper.MapCatawbaRollEntityToCatawbaRollViewModel(x));
            });
            return new JsonResult(JsonConvert.SerializeObject(listOfAllCatawbaIndians));
        }
    }
}
